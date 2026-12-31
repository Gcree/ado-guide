var wv=Object.create;var up=Object.defineProperty;var Tv=Object.getOwnPropertyDescriptor;var Av=Object.getOwnPropertyNames;var Ev=Object.getPrototypeOf,Cv=Object.prototype.hasOwnProperty;var hp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Rv=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Av(t))!Cv.call(i,s)&&s!==e&&up(i,s,{get:()=>t[s],enumerable:!(n=Tv(t,s))||n.enumerable});return i};var fp=(i,t,e)=>(e=i!=null?wv(Ev(i)):{},Rv(t||!i||!i.__esModule?up(e,"default",{value:i,enumerable:!0}):e,i));var bm=hp((Mm,Wu)=>{(function(i,t){typeof Wu=="object"&&Wu.exports?Wu.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:Mm,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0,phaser:.35,prism:.25,bar:2},intro:{lv:[.42,.56,.32,.86,.24,.12,.54],preset:"apex",spread:.66,gobo:.28,spin:.22,speed:.44,color:"whiteAccent",laser:.36,blind:0,phaser:.48,prism:.15,bar:2},calm:{lv:[.3,0,0,.55,.04,0,.44],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},lyric:{lv:[.54,.22,.08,.78,.18,.14,.52],preset:"curtain",spread:.88,gobo:.24,spin:.2,speed:.42,color:"whiteAccent",laser:0,blind:0,phaser:.34,prism:0,bar:1},build:{lv:[.56,.54,.24,.88,.24,.1,.58],preset:"apex",spread:.58,gobo:.22,spin:.45,speed:.64,color:"primary",laser:.18,blind:0,phaser:.76,prism:.22,bar:2},chart:{lv:[.66,.82,.62,.74,.56,.22,.5],preset:"chase",spread:.62,gobo:.2,spin:.65,speed:.84,color:"splitLR",laser:.68,blind:0,phaser:.86,prism:.36,bar:1},gap:{lv:[.42,.8,.42,.72,.58,.24,.46],preset:"xcross",spread:.58,gobo:.35,spin:.72,speed:.74,color:"dual",laser:.78,blind:0,phaser:.65,prism:.78,bar:2},sing:{lv:[.82,.78,.56,.88,.58,.42,.6],preset:"fanout",spread:1,gobo:.32,spin:.4,speed:.58,color:"whiteAccent",laser:.55,blind:.52,phaser:.56,prism:.38,bar:2},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72,phaser:.88,prism:.86,bar:3},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4,phaser:.2,prism:.15,bar:0},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0,phaser:0,prism:0,bar:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0,phaser:.65,prism:.35,bar:2},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52,phaser:.45,prism:.2,bar:2},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"razor",spread:.44,gobo:.2,spin:.28,speed:.52,color:"primary",laser:.4,blind:0,phaser:.78,prism:.15,bar:1,sparse:.55},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"lattice",spread:.56,gobo:.32,spin:.78,speed:.76,color:"splitLR",laser:.86,blind:.24,phaser:.82,prism:.82,bar:3}],n={anobando:[{t0:0,cue:"intro",lv:[.68,.56,.48,.94,.22,.12,.58],preset:"apex",spread:.48,gobo:.12,spin:.2,speed:.45,color:"whiteAccent",c1:"#ff1624",c2:"#f0f7ff",laser:.45,laserCol:"#eef6ff",blind:.18,phaser:.5,prism:0,bar:2},{t0:9.5,cue:"blackout",lv:[0,0,0,.08,0,0,.12],preset:"standby",spread:.4,gobo:0,spin:0,speed:.1,color:"primary",c1:"#c8101c",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:13.8,cue:"lyric",lv:[.22,.62,.46,.72,.14,.16,.42],preset:"razor",spread:.36,gobo:.08,spin:.18,speed:.58,color:"dual",c1:"#ff1624",c2:"#cbe8ff",laser:0,blind:0,sparse:.78,phaser:.72,prism:0,bar:1},{t0:35.2,cue:"build",lv:[.5,.58,.76,.92,.26,.14,.62],preset:"apex",spread:.46,gobo:.15,spin:.45,speed:.72,color:"dual",c1:"#ff1810",c2:"#ff8c2e",laser:0,blind:.28,phaser:.85,prism:.2,bar:2},{t0:41.5,cue:"blackout",lv:[0,0,0,.06,0,0,.08],preset:"standby",spread:.38,gobo:0,spin:0,speed:.1,color:"primary",c1:"#ff1420",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:43.2,cue:"climax",lv:[.84,.92,.74,.98,.82,.32,.66],preset:"lattice",spread:.42,gobo:.18,spin:.65,speed:.92,color:"whiteAccent",c1:"#ff1224",c2:"#f2f8ff",laser:.96,laserCol:"#dceeff",blind:.36,flash:1,strobe:"bar",phaser:.82,prism:.45,bar:2},{t0:57.5,cue:"climax",lv:[.92,.96,.82,1,.88,.36,.72],preset:"lattice",spread:.46,gobo:.22,spin:.85,speed:1.05,color:"dual",c1:"#ff1428",c2:"#ff3ca6",laser:1,laserCol:"#e8f2ff",blind:.56,flash:1,strobe:"bar",phaser:.88,prism:.72,bar:3},{t0:64.8,cue:"gap",lv:[.68,.82,.64,.96,.58,.26,.64],preset:"xcross",spread:.56,gobo:.24,spin:.6,speed:.82,color:"dual",c1:"#ff2414",c2:"#ffbe6b",laser:.62,laserCol:"#ff3b2e",blind:.52,phaser:.65,prism:.55,bar:2},{t0:74.6,cue:"lyric",lv:[.46,.58,.38,.78,.28,.24,.48],preset:"razor",spread:.42,gobo:.14,spin:.28,speed:.62,color:"splitLR",c1:"#ff1428",c2:"#7ec8ff",laser:.18,laserCol:"#b8e2ff",blind:0,sparse:.62,phaser:.64,prism:0,bar:1},{t0:89.5,cue:"build",lv:[.62,.72,.58,.92,.42,.2,.6],preset:"apex",spread:.44,gobo:.15,spin:.5,speed:.78,color:"whiteAccent",c1:"#ff1630",c2:"#ffffff",laser:.35,laserCol:"#ffffff",blind:.32,phaser:.86,prism:.25,bar:2},{t0:94.1,cue:"climax",lv:[.88,.94,.78,.98,.8,.32,.68],preset:"lattice",spread:.44,gobo:.2,spin:.72,speed:.95,color:"whiteAccent",c1:"#1ee848",c2:"#ecfff2",laser:1,laserCol:"#2eff5c",blind:.24,flash:1,strobe:"bar",phaser:.84,prism:.62,bar:2},{t0:113.5,cue:"sing",lv:[.76,.8,.58,.92,.54,.3,.62],preset:"fanout",spread:.62,gobo:.25,spin:.42,speed:.68,color:"whiteAccent",c1:"#f59d2a",c2:"#fff0c8",laser:.58,laserCol:"#ffcf66",blind:.48,phaser:.45,prism:.35,bar:2},{t0:118.5,cue:"gap",lv:[.64,.72,.52,.86,.46,.28,.58],preset:"xcross",spread:.52,gobo:.22,spin:.48,speed:.62,color:"whiteAccent",c1:"#18d4e8",c2:"#cff8ff",laser:.52,laserCol:"#48f0ff",blind:.14,phaser:.52,prism:.4,bar:1},{t0:124.2,cue:"gap",lv:[.26,.64,.42,.7,.32,.72,.45],preset:"razor",spread:.38,gobo:.12,spin:.55,speed:.66,color:"dual",c1:"#d81228",c2:"#ff48a0",laser:.28,laserCol:"#ff5cb0",blind:0,sparse:.55,phaser:.68,prism:.92,bar:1,solo:-1},{t0:130.5,cue:"chart",lv:[.72,.86,.66,.94,.64,.66,.62],preset:"fanout",spread:.5,gobo:.2,spin:.82,speed:.88,color:"whiteAccent",c1:"#ff2e84",c2:"#fff2f8",laser:.68,laserCol:"#ff74b8",blind:.34,flash:1,phaser:.76,prism:.88,bar:2,solo:-1},{t0:136.5,cue:"calm",lv:[.46,.34,.22,.96,.16,.2,.66],preset:"curtain",spread:.66,gobo:.18,spin:.12,speed:.3,color:"whiteAccent",c1:"#7d9fe0",c2:"#eef4ff",laser:0,blind:0,flash:1,phaser:0,prism:0,bar:0},{t0:150.5,cue:"build",lv:[.14,.2,.16,.82,.06,.12,.52],preset:"apex",spread:.42,gobo:.08,spin:.1,speed:.22,color:"whiteAccent",c1:"#a8c0f0",c2:"#ffffff",laser:0,blind:0,phaser:.25,prism:0,bar:4},{t0:154.8,cue:"chart",lv:[.48,.68,.52,.94,.38,.22,.58],preset:"razor",spread:.4,gobo:.1,spin:.45,speed:.72,color:"whiteAccent",c1:"#c8dcff",c2:"#ffffff",laser:.32,laserCol:"#e6f2ff",blind:.2,flash:1,strobe:"beat",sparse:.45,phaser:.8,prism:.25,bar:3},{t0:160.2,cue:"build",lv:[.76,.84,.74,.96,.62,.28,.66],preset:"apex",spread:.46,gobo:.18,spin:.65,speed:.9,color:"whiteAccent",c1:"#ff1424",c2:"#ffffff",laser:.58,laserCol:"#ffd8e0",blind:.48,flash:1,phaser:.9,prism:.5,bar:2},{t0:164.7,cue:"climax",lv:[.96,1,.88,1,.94,.44,.76],preset:"lattice",spread:.44,gobo:.22,spin:.95,speed:1.15,color:"dual",c1:"#ff1224",c2:"#ff3098",laser:1,laserCol:"#dceeff",blind:.68,flash:1,strobe:"bar",phaser:.92,prism:.85,bar:2},{t0:178,cue:"climax",lv:[1,1,.96,1,1,.55,.84],preset:"ballyhoo",spread:.54,gobo:.28,spin:1.25,speed:1.32,color:"whiteAccent",c1:"#ff1c68",c2:"#ffffff",laser:1,laserCol:"#f2f8ff",blind:.92,flash:1,strobe:"half",phaser:1,prism:.95,bar:3},{t0:185.5,cue:"blackout",lv:[.1,.14,.12,.22,.08,0,.2],preset:"standby",spread:.4,gobo:0,spin:.1,speed:.2,color:"primary",c1:"#d0101c",c2:"#ff7040",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:187.2,cue:"outro",lv:[.84,.9,.82,.98,.74,.34,.68],preset:"xcross",spread:.48,gobo:.2,spin:.75,speed:.96,color:"dual",c1:"#ff1418",c2:"#ff8c38",laser:.72,laserCol:"#ff3828",blind:.62,flash:1,strobe:"bar",phaser:.78,prism:.45,bar:2},{t0:206.2,cue:"blackout",lv:[0,0,0,0,0,0,0],preset:"standby",spread:.4,gobo:0,spin:0,speed:0,color:"primary",c1:"#ff1418",c2:"#ffffff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:0}]};function s(d,m){for(var y=d[0],g=1;g<d.length&&m>=d[g].t0;g++)y=d[g];return y}var r=[{preset:"curtain",spread:.88,phaser:.26,sparse:0},{preset:"razor",spread:.52,phaser:.56,sparse:.5},{preset:"wave",spread:1.02,phaser:.32,sparse:0},{preset:"apex",spread:.68,phaser:.44,sparse:0}],o=.06,a=.55,l=.34,c=function(d,m,y){return d<m?m:d>y?y:d},u=function(d,m){return d<=0?1:1-Math.exp(-m/d)};function p(d,m){var y=m&&m.type||"idle";if(y==="standby")return"standby";if(d&&d.ballad)return y==="sing"||y==="climax"||d.climax?"balladLift":"calm";if(d&&d.climax)return"climax";if(y==="lyric"||y==="calm"||y==="gap"||y==="intro"){var g=m.next&&d?m.next.t0-d.t:1/0,v=d&&d.beatP?8*d.beatP:3;if(y!=="calm"&&g>0&&g<=v&&(m.next.type==="sing"||m.next.type==="climax"))return"build";if(y==="lyric"&&d&&d.cue==="listen")return"calm"}return t[y]?y:"idle"}function f(d){var m=!!(d&&d.reduce),y={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,sparse:0,phaser:0,prism:0,barMode:0,solo:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0,c1:null,c2:null,laserCol:null},g=i.map(function(){return 0}),v=0,b=0,S=null,M=-99,T=null,h=null,x=0,_=0,P=null,A=null;function L(){for(var z=0;z<g.length;z++)g[z]=0,y[i[z]]=0;y.cue="standby",y.preset="standby",y.colorMode="primary",y.pod=y.blinderThermal=y.strobe=y.laserGain=y.blackout=y.energy=y.chase=y.sparse=0,y.phaser=y.prism=y.barMode=y.solo=0,y.c1=y.c2=y.laserCol=null,S=null,M=-99,T=null,h=null,x=0,_=0,P=null,A=null}function O(z,E,k,G,K){z=z||{},E=E||{type:"idle"},k=k||0,G=c(G||0,0,.1);var vt=z.t||0,tt=z.playing===!1,F=E.type!=="standby"&&z.songId&&n[z.songId]?n[z.songId]:null,I=F?s(F,vt):null,yt=I?I.cue:p(z,E),bt=!I&&yt==="idle"&&typeof E.key=="number"?(E.key%e.length+e.length)%e.length:-1,$=I||(bt>=0?e[bt]:t[yt]);T!=null&&(vt<T-.05||vt>T+1.5)&&(vt<T-.05&&(M=-99,P=null),S=null,A=null),T=vt;var lt=I?z.songId+"@"+I.t0:E.key!=null?E.key:E.type+"@"+(E.t0||0);lt!==h&&(h!=null&&!z.ballad&&(I&&I.flash?_=.42:!I&&E.tr==="flash"&&(_=.9)),h=lt,x=0),x+=G,_=Math.max(0,_-G);var ht=!I&&!z.ballad&&yt!=="standby"&&!!(K&&K.active),Gt=ht&&!tt,q=0,Ht=0;if(Gt&&K.luma!=null&&Number.isFinite(+K.luma)){var se=c(+K.luma,0,1);se<.024&&!z.climax&&yt!=="climax"&&(q=1),A!=null&&se-A>.24&&!m&&vt-M>=l&&(Ht=1,_=Math.max(_,.36)),A=se}else A=null;if(I)y.blackout=!tt&&I.blackout?1:0;else{var Bt=E.next&&E.next.tr==="flash"?E.next.t0-vt:-1;Bt>0&&z.toClimax>0&&(Bt=Math.min(Bt,z.toClimax));var le=!tt&&!z.ballad&&!z.climax&&Bt>0&&Bt<=c(z.beatP||.35,.25,.6);y.blackout=le||q?1:0}for(var $t=0,Ot=yt==="climax"||_>0||I&&I.flash||Ht>0,Vt=0;Vt<i.length;Vt++){var ce=$.lv[Vt];g[Vt]+=(ce-g[Vt])*u(ce>g[Vt]?Ot?.05:.22:I?.26:.45,G),Math.abs(g[Vt]-ce)<.002&&(g[Vt]=ce),y[i[Vt]]=y.blackout?0:g[Vt],$t+=y[i[Vt]]}y.energy=$t/i.length,y.pod=y.blackout?0:c(y.truss*.55+y.mh*.6,0,1);var fe=!I&&yt==="lyric"&&typeof E.key=="number"?r[(E.key%r.length+r.length)%r.length]:null;y.cue=yt,y.colorMode=$.color,y.preset=fe?fe.preset:$.preset,I&&I.c1?(y.c1=I.c1,y.c2=I.c2||null,y.laserCol=I.laserCol||null):ht&&K.vivid&&K.luma!=null&&Number.isFinite(+K.luma)&&+K.luma>.24&&K.c1?(y.c1=K.c1,y.c2=K.c2||null,y.laserCol=$.laser>.2?K.c2||K.c1:null):y.c1=y.c2=y.laserCol=null,y.sparse=fe?fe.sparse:$.sparse?$.sparse:0,y.phaser=m||tt||y.blackout?0:fe?fe.phaser:$.phaser||0;var te=m||y.blackout?0:$.prism||0;y.prism+=(te-y.prism)*u(.28,G),te===0&&y.prism<.01&&(y.prism=0),y.solo=I&&I.solo?I.solo:yt==="gap"&&!z.ballad?-1:0,y.barMode=y.blackout?I&&I.bar===0?0:4:$.bar!=null?$.bar:0,y.beamSpread+=((fe?fe.spread:$.spread)-y.beamSpread)*u(I?.18:.35,G),y.goboDepth+=($.gobo-y.goboDepth)*u(.4,G),y.goboSpin=m?0:$.spin,m||(b+=G*$.speed*(tt?.4:1),v+=G*$.spin),y.sweep=b,y.spinPhase=v,y.chase=!m&&!tt&&(y.preset==="chase"||y.preset==="ballyhoo"||y.preset==="razor")?1:0;var re=!z.ballad&&yt!=="calm"&&yt!=="standby"&&yt!=="blackout",kt=0;re&&(kt=$.blind,!I&&yt==="sing"?kt=c(.5+(z.hit||0)*.13,.45,.65):!I&&yt==="climax"?kt=x<1.2||z.down&&!m?1:$.blind:!I&&yt==="outro"&&(kt=$.blind*Math.exp(-x/5)),tt&&(kt*=.4),kt=Math.max(kt,_>0?I||Ht?.72:1:0,c(k*1.2,0,1)),y.blackout&&(kt=0)),y.blinderThermal+=(kt-y.blinderThermal)*u(kt>y.blinderThermal?o:a,G),kt===0&&y.blinderThermal<.004&&(y.blinderThermal=0),y.strobe*=Math.exp(-G/.055),y.strobe<.02&&(y.strobe=0);var de=z.beatP>0,qt=null;!m&&!tt&&!y.blackout&&re&&((Ht||I&&I.flash&&lt!==P)&&vt-M>=l&&(y.strobe=1,M=vt),de&&(I&&I.strobe?I.strobe==="half"?qt=Math.floor(z.swing*2):I.strobe==="beat"?qt=Math.floor(z.swing):I.strobe==="bar"&&(qt=Math.floor(z.swing/4)):I||(yt==="climax"?qt=Math.floor(z.swing*2):yt==="chart"&&(qt=z.cue==="jump"?Math.floor(z.swing):Math.floor(z.swing/4))))),P=lt,qt!==null&&S!==null&&qt!==S&&vt-M>=l&&(y.strobe=1,M=vt),S=qt,(m||!re||y.blackout)&&(y.strobe=0);var Me=!re||y.blackout?0:$.laser;return y.laserGain+=(Me-y.laserGain)*u(Me>y.laserGain?.12:.25,G),Me===0&&(y.laserGain<.01||y.blackout)&&(y.laserGain=0),y}return{step:O,reset:L,state:y}}return{GROUPS:i,CUES:t,SONG_SCRIPTS:n,FLASH_GAP:l,cueName:p,createLighting:f}})});var Pm=hp((Rm,Xu)=>{(function(i,t){typeof Xu=="object"&&Xu.exports?Xu.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:Rm,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(T){return{m:"vj",vj:T}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(T,h){return(T%h+h)%h},u=function(T){var h=Math.imul((T|0)^2654435769,2246822507);return h^=h>>>13,h=Math.imul(h,3266489909),(h^h>>>16)>>>0};function p(T){if(!T)return"";if(T.listen)return"listen";var h=T.acts&&T.acts.length?T.acts[0]:"";return h==="clap"&&T.call&&String(T.call).indexOf("\u53CD\u62CD")>=0?"offbeat":h}function f(T,h,x){var _=T.lines[h],P=T.lines[h+1];return _.dur!=null?_.t+_.dur:P?Math.min(P.t,_.t+10):Math.min(x,_.t+6)}function d(T){return T.beat?{P:60/T.beat[0],b0:+T.beat[1]||0,bars:!!T.beat[2]}:null}function m(T){return function(h){if(!T)return h;var x=Math.round((h-T.b0)/T.P),_=T.b0+x*T.P;if(T.bars){var P=Math.round((h-T.b0)/(4*T.P))*4,A=T.b0+P*T.P;Math.abs(A-h)<=.75*T.P&&(_=A)}return Math.max(0,_)}}function y(T,h){var x=d(T),_=[];return h=h||1e9,T.lines.forEach(function(P,A){var L=p(P);if(i[L]){var O=f(T,A,h),z=_.length;if(x&&(L==="clap"||L==="offbeat"||L==="jump"||L==="wave"))for(var E=Math.ceil((P.t-x.b0)/x.P-.3),k=Math.floor((O-.05-x.b0)/x.P),G=E;G<=k&&_.length-z<64;G++)L==="offbeat"&&c(G,2)!==1||L==="wave"&&c(G,2)!==0||_.push({t:x.b0+G*x.P,kind:L,len:0,label:"",line:A,first:_.length===z});_.length===z&&_.push({t:P.t,kind:L,len:Math.max(0,Math.min(O-P.t,6)),label:L==="call"?String(P.call||""):"",line:A,first:!0})}}),_.sort(function(P,A){return P.t-A.t})}function g(T,h){h=h||{};var x=T.lines||[],_=x.length,P=d(T),A=m(P),L=_?f(T,_-1,1/0):0,O=h.dur>0?h.dur:_?L+6:60,z=function(wt){return P?wt*P.P:wt*.5},E=P?Math.min(3,Math.max(1.5,z(4))):2,k=P?Math.max(3,z(8)):3.5,G=P?Math.max(6,z(16)):8,K=[];x.forEach(function(wt,Wt){var jt=p(wt),N=f(T,Wt,O);i[jt]?K.push({t0:Math.max(0,wt.t-E),t1:N+.3,type:"chart",pri:3,line:Wt}):K.push({t0:wt.t,t1:N,type:jt==="sing"?"sing":jt==="listen"||T.ballad?"calm":"lyric",pri:jt==="sing"?2:1,line:Wt})}),T.climax!=null&&T.climax<O&&K.push({t0:T.climax,t1:Math.min(O,T.climax+Math.max(4,z(8))),type:"climax",pri:4,line:-1});var vt=[0,O];K.forEach(function(wt){vt.push(Math.min(O,Math.max(0,wt.t0)),Math.min(O,Math.max(0,wt.t1)))}),vt.sort(function(wt,Wt){return wt-Wt});for(var tt=_?x[0].t:O,F=[],I=0;I<vt.length-1;I++){var yt=vt[I],bt=vt[I+1];if(!(bt-yt<.001)){var $=(yt+bt)/2,lt=null;K.forEach(function(wt){$>=wt.t0&&$<wt.t1&&(!lt||wt.pri>lt.pri||wt.pri===lt.pri&&wt.t0>lt.t0)&&(lt=wt)});var ht=lt?lt.type:$<tt?"intro":$>=L?"outro":"gap";F.push({t0:yt,t1:bt,type:ht,line:lt?lt.line:-1,starts:lt&&lt.type!=="chart"&&lt.type!=="climax"&&Math.abs(yt-x[lt.line].t)<.001?[yt]:[]})}}var Gt=Math.max(2.5,z(4)),q=[];F.forEach(function(wt){var Wt=q[q.length-1];if(Wt&&Wt.type===wt.type){Wt.t1=wt.t1,Wt.starts=Wt.starts.concat(wt.starts);return}q.push({t0:wt.t0,t1:wt.t1,type:wt.type,line:wt.line,starts:wt.starts.slice()})});var Ht=function(wt){return wt.type==="chart"||wt.type==="climax"};for(I=1;I<q.length-1;I++)!Ht(q[I])&&q[I-1].type==="chart"&&q[I+1].type==="chart"&&q[I].t1-q[I].t0<Gt&&(q[I-1].t1=q[I+1].t1,q.splice(I,2),I--);var se=function(wt){return wt&&(wt.type==="lyric"||wt.type==="calm"||wt.type==="sing")};for(I=0;I<q.length;I++){var Bt=q[I];Bt.type!=="gap"||Bt.t1-Bt.t0>=k||(se(q[I-1])?(q[I-1].t1=Bt.t1,q.splice(I,1),I--):se(q[I+1])&&(q[I+1].t0=Bt.t0,q.splice(I,1),I--))}for(I=1;I<q.length;I++)q[I].type===q[I-1].type&&q[I].type!=="climax"&&(q[I-1].t1=q[I].t1,q[I-1].starts=q[I-1].starts.concat(q[I].starts),q.splice(I,1),I--);for(var le=0,$t=!0;$t&&le<200;le++){for($t=!1,I=0;I<q.length;I++){var Ot=q[I];if(!(Ht(Ot)||Ot.t1-Ot.t0>=k||q.length===1)){var Vt=q[I-1],ce=q[I+1];Vt&&!Ht(Vt)?(Vt.t1=Ot.t1,Vt.starts=Vt.starts.concat(Ot.starts)):ce&&!Ht(ce)?(ce.t0=Ot.t0,ce.starts=Ot.starts.concat(ce.starts)):Vt?Vt.t1=Ot.t1:ce.t0=Ot.t0,q.splice(I,1),$t=!0;break}}for(I=1;I<q.length;I++)q[I].type===q[I-1].type&&q[I].type!=="climax"&&(q[I-1].t1=q[I].t1,q[I-1].starts=q[I-1].starts.concat(q[I].starts),q.splice(I,1),I--,$t=!0)}for(I=1;I<q.length;I++){var fe=A(q[I].t0);fe>q[I-1].t0+.2&&fe<q[I].t1-.2?(q[I-1].t1=fe,q[I].t0=fe):q[I].t0=q[I-1].t1}var te=[];q.forEach(function(wt){if(Ht(wt)||wt.t1-wt.t0<=G){te.push(re(wt,wt.t0,wt.t1,0));return}for(var Wt=wt.starts.map(A).filter(function(at){return at>wt.t0+k-.001&&at<wt.t1-k+.001}),jt=wt.t0,N=0;wt.t1-jt>G;){var w=Wt.filter(function(at){return at>=jt+k-.001&&at<=jt+G+.001}),H=w.length?w[w.length-1]:A(jt+G);if(H<=jt+.5||wt.t1-H<k*.75)break;te.push(re(wt,jt,H,N++)),jt=H}te.push(re(wt,jt,wt.t1,N))});function re(wt,Wt,jt,N){return{t0:Wt,t1:jt,type:wt.type,line:wt.line,part:N}}var kt=0,de="",qt=["pan","push","low"],Me=[t.tunnel,t.lasers,t.eq,t.kaleido];te.forEach(function(wt,Wt){var jt,N,w="",H=(kt>>1)%2,at;if(wt.type==="chart")jt=N={m:"chart"};else if(wt.type==="climax"){var ft=K.some(function(xt){return xt.type==="chart"&&xt.t0<wt.t1&&xt.t1>wt.t0});jt={m:"crowd"},N=ft?{m:"chart"}:{m:"vj",vj:t.burst},w="crane"}else if(wt.type==="sing")at={m:"crowd"},w=wt.part%2?"pan":"crane",jt=H?at:{m:"lyric"},N=H?{m:"lyric"}:at,kt++;else if(wt.type==="lyric"||wt.type==="calm")at=kt%2?{m:"vj",vj:wt.type==="calm"?t.kaleido:Me[(kt>>1)%4]}:{m:"crowd"},jt=H?at:{m:"lyric"},N=H?{m:"lyric"}:at,kt++;else if(wt.type==="outro")jt={m:"crowd"},N={m:"vj",vj:t.eq},w="crane",wt.part%2&&(jt={m:"vj",vj:t.kaleido},N={m:"crowd"},w="pan");else{var Lt=wt.type==="intro"?wt.part%2?t.tunnel:t.kaleido:wt.part%2?t.lasers:t.eq;jt=wt.part%2?{m:"crowd"}:{m:"vj",vj:Lt},N=wt.part%2?{m:"vj",vj:Lt}:{m:"crowd"}}(jt.m==="crowd"||N.m==="crowd")&&!w&&(w=qt[u(Wt*31+kt)%3],w===de&&(w=qt[(qt.indexOf(w)+1)%3])),w&&(de=w);var Ft=te[Wt-1];wt.tr=Ft?wt.type==="climax"?"flash":wt.type==="chart"?"glitch":Ft.type==="chart"||Ft.type==="climax"?"wipe":wt.type==="calm"||T.ballad?"fade":kt%4===3?"wipe":"cut":"cut",wt.L=jt,wt.R=N,wt.cam=w,wt.looks=a[wt.type==="lyric"&&(kt>>1)%2?"lyric2":wt.type]||a.idle});var J=[],_e=Math.min(20,O*.15),ye=function(wt){var Wt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[wt.type]||0,jt=(wt.t0+wt.t1)/2/O;return Wt+(jt>.3&&jt<.75?1:0)+Math.min(1,(wt.t1-wt.t0)/G)*.5},ne=te.map(function(wt,Wt){return{s:wt,idx:Wt}}).filter(function(wt){var Wt=wt.s;return Wt.type!=="climax"&&(Wt.L.m==="crowd"||Wt.R.m==="crowd")&&Wt.t1-Wt.t0>=Math.min(k,4)&&Wt.t0>=_e}).sort(function(wt,Wt){return ye(Wt.s)-ye(wt.s)||wt.s.t0-Wt.s.t0});if(ne[0]&&J.push(ne[0].idx),O>150){var zt=ne.filter(function(wt){return Math.abs(wt.s.t0-ne[0].s.t0)>=60})[0];zt&&J.push(zt.idx)}return J.forEach(function(wt){te[wt].cam="you"}),{dur:O,segs:te,you:J.sort(function(wt,Wt){return wt-Wt})}}function v(T,h){var x=T.segs,_=0,P=x.length-1;if(!x.length)return-1;if(h<x[0].t0)return 0;for(;_<P;){var A=_+P+1>>1;x[A].t0<=h?_=A:P=A-1}return _}var b=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function S(T){var h=Math.floor(T/8),x=b[c(h,b.length)];return{key:h,t0:h*8,t1:h*8+8,type:"idle",L:x.L,R:x.R,cam:x.cam,tr:x.tr,line:-1,looks:a.idle}}function M(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:f,kindOf:p,notes:y,plan:g,at:v,idle:S,standby:M}})});var Js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qp=0,mf=1,t0=2;var Da=1,e0=2,go=3,Vn=0,ti=1,Xe=2,As=0,vo=1,Tn=2,gf=3,vf=4,Yc=5;var ls=100,n0=101,i0=102,s0=103,r0=104,qc=200,Na=201,o0=202,a0=203,Fa=204,xf=205,l0=206,c0=207,u0=208,yf=209,h0=210,f0=211,d0=212,p0=213,m0=214,hc=0,fc=1,dc=2,Qr=3,pc=4,mc=5,gc=6,vc=7,Kc=0,g0=1,v0=2,Vi=0,_f=1,Mf=2,bf=3,Ua=4,Sf=5,wf=6,Tf=7;var Af=300,Sr=301,xo=302,Zc=303,$c=304,zi=1e3,Ci=1001,xc=1002,Zn=1003,x0=1004;var Oa=1005;var Dn=1006,Jc=1007;var Es=1008;var ai=1009,Ef=1010,Cf=1011,yo=1012,jc=1013,es=1014,Wi=1015,Di=1016,Qc=1017,tu=1018,wr=1020,Rf=35902,Pf=35899,If=1021,Lf=1022,ns=1023,Ss=1026,Cs=1027,eu=1028,nu=1029,Qs=1030,iu=1031;var su=1033,za=33776,Ba=33777,ka=33778,Ga=33779,ru=35840,ou=35841,au=35842,lu=35843,cu=36196,uu=37492,hu=37496,fu=37488,du=37489,Ha=37490,pu=37491,mu=37808,gu=37809,vu=37810,xu=37811,yu=37812,_u=37813,Mu=37814,bu=37815,Su=37816,wu=37817,Tu=37818,Au=37819,Eu=37820,Cu=37821,Ru=36492,Pu=36494,Iu=36495,Lu=36283,Du=36284,Va=36285,Nu=36286;var sa=2300,yc=2301,cc=2302,ef=2303,nf=2400,sf=2401,rf=2402;var y0=3200;var _o=0,_0=1,Rs="",an="srgb",ra="srgb-linear",oa="linear",dn="srgb";var uc=7680;var M0=519,b0=512,S0=513,w0=514,Df=515,T0=516,A0=517,Nf=518,Ff=519,Uf=35044;var Of="300 es",Oi=2e3,to=2001;function Pv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Iv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function E0(){let i=aa("canvas");return i.style.display="block",i}var dp={},eo=null;function la(...i){let t="THREE."+i.shift();eo?eo("log",t,...i):console.log(t,...i)}function C0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=C0(i);let t="THREE."+i.shift();if(eo)eo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function De(...i){i=C0(i);let t="THREE."+i.shift();if(eo)eo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qo(...i){let t=i.join(" ");t in dp||(dp[t]=!0,Ie(...i))}function R0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var P0={[hc]:hc,[dc]:gc,[pc]:pc,[Qr]:mc,[fc]:fc,[gc]:dc,[vc]:vc,[mc]:Qr},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pp=1234567,ta=Math.PI/180,no=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function zf(i,t){return(i%t+t)%t}function Lv(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dv(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function Nv(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function Fv(i,t=1){return t-Math.abs(zf(i,t*2)-t)}function Uv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ov(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bv(i,t){return i+Math.random()*(t-i)}function kv(i){return i*(.5-Math.random())}function Gv(i){i!==void 0&&(pp=i);let t=pp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hv(i){return i*ta}function Vv(i){return i*no}function Wv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yv(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),p=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*p,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*p,a*c);break;case"ZXZ":i.set(l*p,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(i,t){if(t.constructor===Float32Array)return i;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gf(i,t){if(t.constructor===Float32Array)return i;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var An={DEG2RAD:ta,RAD2DEG:no,generateUUID:Ps,clamp:We,euclideanModulo:zf,mapLinear:Lv,inverseLerp:Dv,lerp:ea,damp:Nv,pingpong:Fv,smoothstep:Uv,smootherstep:Ov,randInt:zv,randFloat:Bv,randFloatSpread:kv,seededRandom:Gv,degToRad:Hv,radToDeg:Vv,isPowerOfTwo:Wv,ceilPowerOfTwo:Xv,floorPowerOfTwo:Bf,setQuaternionFromProperEuler:Yv,normalize:Gf,denormalize:kf},qf=class qf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qf.prototype.isVector2=!0;var ie=qf,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(p!==y||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+p*y;g<0&&(f=-f,d=-d,m=-m,y=-y,g=-g);let v=1-a;if(g<.9995){let b=Math.acos(g),S=Math.sin(b);v=Math.sin(v*b)/S,a=Math.sin(a*b)/S,l=l*v+f*a,c=c*v+d*a,u=u*v+m*a,p=p*v+y*a}else{l=l*v+f*a,c=c*v+d*a,u=u*v+m*a,p=p*v+y*a;let b=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=b,c*=b,u*=b,p*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*p+l*d-c*f,t[e+1]=l*m+u*f+c*p-a*d,t[e+2]=c*m+u*d+a*f-l*p,t[e+3]=u*m-a*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),p=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*p+c*d*m,this._y=c*d*p-f*u*m,this._z=c*u*m+f*d*p,this._w=c*u*p-f*d*m;break;case"YXZ":this._x=f*u*p+c*d*m,this._y=c*d*p-f*u*m,this._z=c*u*m-f*d*p,this._w=c*u*p+f*d*m;break;case"ZXY":this._x=f*u*p-c*d*m,this._y=c*d*p+f*u*m,this._z=c*u*m+f*d*p,this._w=c*u*p-f*d*m;break;case"ZYX":this._x=f*u*p-c*d*m,this._y=c*d*p+f*u*m,this._z=c*u*m-f*d*p,this._w=c*u*p+f*d*m;break;case"YZX":this._x=f*u*p+c*d*m,this._y=c*d*p+f*u*m,this._z=c*u*m-f*d*p,this._w=c*u*p-f*d*m;break;case"XZY":this._x=f*u*p-c*d*m,this._y=c*d*p-f*u*m,this._z=c*u*m+f*d*p,this._w=c*u*p+f*d*m;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],p=e[10],f=n+a+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kf=class Kf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*u,this.y=n+l*u+a*c-r*p,this.z=s+l*p+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this.z=We(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this.z=We(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kf.prototype.isVector3=!0;var Y=Kf,Ih=new Y,mp=new Sn,Zf=class Zf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],p=n[7],f=n[2],d=n[5],m=n[8],y=s[0],g=s[3],v=s[6],b=s[1],S=s[4],M=s[7],T=s[2],h=s[5],x=s[8];return r[0]=o*y+a*b+l*T,r[3]=o*g+a*S+l*h,r[6]=o*v+a*M+l*x,r[1]=c*y+u*b+p*T,r[4]=c*g+u*S+p*h,r[7]=c*v+u*M+p*x,r[2]=f*y+d*b+m*T,r[5]=f*g+d*S+m*h,r[8]=f*v+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=e*p+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=p*y,t[1]=(s*c-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Qo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(t,e)),this}rotate(t){return Qo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-t)),this}translate(t,e){return Qo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zf.prototype.isMatrix3=!0;var Oe=Zf,Lh=new Oe,gp=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qv(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dn&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dn&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:dn,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var tn=qv();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dr===void 0&&(Dr=aa("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kv=0,io=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dh(s[o].image)):r.push(Dh(s[o]))}else r=Dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Zv=0,Nh=new Y,jn=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Dn,o=Es,a=ns,l=ai,c=i.DEFAULT_ANISOTROPY,u=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=Ps(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nh).x}get height(){return this.source.getSize(Nh).y}get depth(){return this.source.getSize(Nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Af;jn.DEFAULT_ANISOTROPY=1;var $f=class $f{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],v=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,T=(v+1)/2,h=(u+f)/4,x=(p+y)/4,_=(m+g)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=h/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=h/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=_/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(p-y)*(p-y)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(p-y)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=We(this.x,t.x,e.x),this.y=We(this.y,t.y,e.y),this.z=We(this.z,t.z,e.z),this.w=We(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=We(this.x,t,e),this.y=We(this.y,t,e),this.z=We(this.z,t,e),this.w=We(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$f.prototype.isVector4=!0;var cn=$f,Mc=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new cn(0,0,t,e),this.scissorTest=!1,this.viewport=new cn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new io(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xc=class Xc{constructor(t,e,n,s,r,o,a,l,c,u,p,f,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,p,f,d,m,y,g)}set(t,e,n,s,r,o,a,l,c,u,p,f,d,m,y,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=p,v[14]=f,v[3]=d,v[7]=m,v[11]=y,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),o=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*p,m=a*u,y=a*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=d+m*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*p,m=c*u,y=c*p;e[0]=f+y*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*p,m=c*u,y=c*p;e[0]=f-y*a,e[4]=-o*p,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*p,m=a*u,y=a*p;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+y,e[1]=l*p,e[5]=y*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*u,e[4]=y-f*p,e[8]=m*p+d,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*p+m,e[10]=f-y*p}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=f*p+y,e[5]=o*u,e[9]=d*p-m,e[2]=m*p-d,e[6]=a*u,e[10]=y*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($v,t,Jv)}lookAt(t,e,n){let s=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Hs.crossVectors(n,Ti),Hs.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Hs.crossVectors(n,Ti)),Hs.normalize(),Fl.crossVectors(Ti,Hs),s[0]=Hs.x,s[4]=Fl.x,s[8]=Ti.x,s[1]=Hs.y,s[5]=Fl.y,s[9]=Ti.y,s[2]=Hs.z,s[6]=Fl.z,s[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],p=n[5],f=n[9],d=n[13],m=n[2],y=n[6],g=n[10],v=n[14],b=n[3],S=n[7],M=n[11],T=n[15],h=s[0],x=s[4],_=s[8],P=s[12],A=s[1],L=s[5],O=s[9],z=s[13],E=s[2],k=s[6],G=s[10],K=s[14],vt=s[3],tt=s[7],F=s[11],I=s[15];return r[0]=o*h+a*A+l*E+c*vt,r[4]=o*x+a*L+l*k+c*tt,r[8]=o*_+a*O+l*G+c*F,r[12]=o*P+a*z+l*K+c*I,r[1]=u*h+p*A+f*E+d*vt,r[5]=u*x+p*L+f*k+d*tt,r[9]=u*_+p*O+f*G+d*F,r[13]=u*P+p*z+f*K+d*I,r[2]=m*h+y*A+g*E+v*vt,r[6]=m*x+y*L+g*k+v*tt,r[10]=m*_+y*O+g*G+v*F,r[14]=m*P+y*z+g*K+v*I,r[3]=b*h+S*A+M*E+T*vt,r[7]=b*x+S*L+M*k+T*tt,r[11]=b*_+S*O+M*G+T*F,r[15]=b*P+S*z+M*K+T*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],p=t[6],f=t[10],d=t[14],m=t[3],y=t[7],g=t[11],v=t[15],b=l*d-c*f,S=a*d-c*p,M=a*f-l*p,T=o*d-c*u,h=o*f-l*u,x=o*p-a*u;return e*(y*b-g*S+v*M)-n*(m*b-g*T+v*h)+s*(m*S-y*T+v*x)-r*(m*M-y*h+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=t[9],f=t[10],d=t[11],m=t[12],y=t[13],g=t[14],v=t[15],b=e*a-n*o,S=e*l-s*o,M=e*c-r*o,T=n*l-s*a,h=n*c-r*a,x=s*c-r*l,_=u*y-p*m,P=u*g-f*m,A=u*v-d*m,L=p*g-f*y,O=p*v-d*y,z=f*v-d*g,E=b*z-S*O+M*L+T*A-h*P+x*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/E;return t[0]=(a*z-l*O+c*L)*k,t[1]=(s*O-n*z-r*L)*k,t[2]=(y*x-g*h+v*T)*k,t[3]=(f*h-p*x-d*T)*k,t[4]=(l*A-o*z-c*P)*k,t[5]=(e*z-s*A+r*P)*k,t[6]=(g*M-m*x-v*S)*k,t[7]=(u*x-f*M+d*S)*k,t[8]=(o*O-a*A+c*_)*k,t[9]=(n*A-e*O-r*_)*k,t[10]=(m*h-y*M+v*b)*k,t[11]=(p*M-u*h-d*b)*k,t[12]=(a*P-o*L-l*_)*k,t[13]=(e*L-n*P+s*_)*k,t[14]=(y*S-m*T-g*b)*k,t[15]=(u*T-p*S+f*b)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,p=a+a,f=r*c,d=r*u,m=r*p,y=o*u,g=o*p,v=a*p,b=l*c,S=l*u,M=l*p,T=n.x,h=n.y,x=n.z;return s[0]=(1-(y+v))*T,s[1]=(d+M)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-M)*h,s[5]=(1-(f+v))*h,s[6]=(g+b)*h,s[7]=0,s[8]=(m+S)*x,s[9]=(g-b)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Nr.set(s[0],s[1],s[2]).length(),a=Nr.set(s[4],s[5],s[6]).length(),l=Nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ji.copy(this);let c=1/o,u=1/a,p=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=p,Ji.elements[9]*=p,Ji.elements[10]*=p,e.setFromRotationMatrix(Ji),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Oi,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Oi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===to)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Oi,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Oi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===to)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xc.prototype.isMatrix4=!0;var Le=Xc,Nr=new Y,Ji=new Le,$v=new Y(0,0,0),Jv=new Y(1,1,1),Hs=new Y,Fl=new Y,Ti=new Y,xp=new Le,yp=new Sn,Bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],p=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yp.setFromEuler(this),this.setFromQuaternion(yp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jv=0,_p=new Y,Fr=new Sn,gs=new Le,Ul=new Y,Vo=new Y,Qv=new Y,tx=new Sn,Mp=new Y(1,0,0),bp=new Y(0,1,0),Sp=new Y(0,0,1),wp={type:"added"},ex={type:"removed"},Ur={type:"childadded",child:null},Fh={type:"childremoved",child:null},$e=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Bi,n=new Sn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Oe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Mp,t)}rotateY(t){return this.rotateOnAxis(bp,t)}rotateZ(t){return this.rotateOnAxis(Sp,t)}translateOnAxis(t,e){return _p.copy(t).applyQuaternion(this.quaternion),this.position.add(_p.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mp,t)}translateY(t){return this.translateOnAxis(bp,t)}translateZ(t){return this.translateOnAxis(Sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ul.copy(t):Ul.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Vo,Ul,this.up):gs.lookAt(Ul,Vo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(gs),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(De("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ex),Fh.child=t,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,Qv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,tx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),p=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new Y(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},nx={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),v=this._getHandJoint(c,y);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function Uh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,tn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=tn.workingColorSpace){return this.r=t,this.g=e,this.b=n,tn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=tn.workingColorSpace){if(t=zf(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Uh(o,r,t+1/3),this.g=Uh(o,r,t),this.b=Uh(o,r,t-1/3)}return tn.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=I0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return tn.workingToColorSpace(oi.copy(this),t),Math.round(We(oi.r*255,0,255))*65536+Math.round(We(oi.g*255,0,255))*256+Math.round(We(oi.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=tn.workingColorSpace){tn.workingToColorSpace(oi.copy(this),e);let n=oi.r,s=oi.g,r=oi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=tn.workingColorSpace){return tn.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=an){tn.workingToColorSpace(oi.copy(this),t);let e=oi.r,n=oi.g,s=oi.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+e,Vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vs),t.getHSL(Ol);let n=ea(Vs.h,Ol.h,e),s=ea(Vs.s,Ol.s,e),r=ea(Vs.l,Ol.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Kt;Kt.NAMES=I0;var ua=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vr=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new Y,vs=new Y,Oh=new Y,xs=new Y,Or=new Y,zr=new Y,Tp=new Y,zh=new Y,Bh=new Y,kh=new Y,Gh=new cn,Hh=new cn,Vh=new cn,Ms=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ji.subVectors(t,e),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ji.subVectors(s,e),vs.subVectors(n,e),Oh.subVectors(t,e);let o=ji.dot(ji),a=ji.dot(vs),l=ji.dot(Oh),c=vs.dot(vs),u=vs.dot(Oh),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gh.setScalar(0),Hh.setScalar(0),Vh.setScalar(0),Gh.fromBufferAttribute(t,e),Hh.fromBufferAttribute(t,n),Vh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gh,r.x),o.addScaledVector(Hh,r.y),o.addScaledVector(Vh,r.z),o}static isFrontFacing(t,e,n,s){return ji.subVectors(n,e),vs.subVectors(t,e),ji.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),ji.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),zr.subVectors(r,n),zh.subVectors(t,n);let l=Or.dot(zh),c=zr.dot(zh);if(l<=0&&c<=0)return e.copy(n);Bh.subVectors(t,s);let u=Or.dot(Bh),p=zr.dot(Bh);if(u>=0&&p<=u)return e.copy(s);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Or,o);kh.subVectors(t,r);let d=Or.dot(kh),m=zr.dot(kh);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(zr,a);let g=u*m-d*p;if(g<=0&&p-u>=0&&d-m>=0)return Tp.subVectors(r,s),a=(p-u)/(p-u+(d-m)),e.copy(s).addScaledVector(Tp,a);let v=1/(g+y+f);return o=y*v,a=f*v,e.copy(n).addScaledVector(Or,o).addScaledVector(zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},os=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qi):Qi.fromBufferAttribute(r,o),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zl.copy(n.boundingBox)),zl.applyMatrix4(t.matrixWorld),this.union(zl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wo),Bl.subVectors(this.max,Wo),Br.subVectors(t.a,Wo),kr.subVectors(t.b,Wo),Gr.subVectors(t.c,Wo),Ws.subVectors(kr,Br),Xs.subVectors(Gr,kr),dr.subVectors(Br,Gr);let e=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-dr.z,dr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,dr.z,0,-dr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-dr.y,dr.x,0];return!Wh(e,Br,kr,Gr,Bl)||(e=[1,0,0,0,1,0,0,0,1],!Wh(e,Br,kr,Gr,Bl))?!1:(kl.crossVectors(Ws,Xs),e=[kl.x,kl.y,kl.z],Wh(e,Br,kr,Gr,Bl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Qi=new Y,zl=new os,Br=new Y,kr=new Y,Gr=new Y,Ws=new Y,Xs=new Y,dr=new Y,Wo=new Y,Bl=new Y,kl=new Y,pr=new Y;function Wh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){pr.fromArray(i,r);let a=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=t.dot(pr),c=e.dot(pr),u=n.dot(pr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Fn=new Y,Gl=new ie,ix=0,Un=class extends ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ix++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uf,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=t!==void 0?Fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gl.fromBufferAttribute(this,e),Gl.applyMatrix3(t),this.setXY(e,Gl.x,Gl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix3(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var ha=class extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}},sx=new os,Xo=new Y,Xh=new Y,ws=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(Xh)),this.expandByPoint(Xo.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rx=0,Ui=new Le,Yh=new $e,Hr=new Y,Ai=new os,Yo=new os,Kn=new Y,mn=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pv(t)?fa:ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,n){return Ui.makeTranslation(t,e,n),this.applyMatrix4(Ui),this}scale(t,e,n){return Ui.makeScale(t,e,n),this.applyMatrix4(Ui),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Kn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Kn),Kn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Kn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Kn.addVectors(Ai.min,Yo.min),Ai.expandByPoint(Kn),Kn.addVectors(Ai.max,Yo.max),Ai.expandByPoint(Kn)):(Ai.expandByPoint(Yo.min),Ai.expandByPoint(Yo.max))}Ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kn.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(t,c),Kn.add(Hr)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new Y,l[P]=new Y;let u=new Y,p=new Y,f=new Y,d=new ie,m=new ie,y=new ie,g=new Y,v=new Y;function b(P,A,L){c[P]=c[A]=c[L]=1,u.fromBufferAttribute(n,P),p.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),p.sub(u),f.sub(u),m.sub(d),y.sub(d);let O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(g.copy(p).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(O),v.copy(f).multiplyScalar(m.x).addScaledVector(p,-y.x).multiplyScalar(O),a[P].add(g),a[A].add(g),a[L].add(g),l[P].add(v),l[A].add(v),l[L].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,A=S.length;P<A;++P){let L=S[P],O=L.start,z=L.count;for(let E=O,k=O+z;E<k;E+=3)b(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let M=new Y,T=new Y,h=new Y,x=new Y;function _(P){h.fromBufferAttribute(s,P),x.copy(h);let A=a[P];M.copy(A),M.sub(h.multiplyScalar(h.dot(A))).normalize(),T.crossVectors(x,A);let O=T.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,O)}for(let P=0,A=n.count;P<A;++P)c[P]&&_(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,p=new Y;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,p=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let v=0;v<u;v++)f[m++]=c[d++]}return new Un(f,u,p)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,p=c.length;u<p;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let f=0,d=p.length;f<d;f++)u.push(p[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uf,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ap(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ap(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ap(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hi=new Y,da=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Fu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.data.array)}},qh=new Y,ox=new Y,ax=new Oe,Ei=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qh.subVectors(n,e).cross(ox.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ax.getNormalMatrix(t),s=this.coplanarPoint(qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lx=0,ki=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=vo,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=xf,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ri=class extends ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vr,qo=new Y,Wr=new Y,Xr=new Y,Yr=new ie,Ko=new ie,L0=new Le,Hl=new Y,Zo=new Y,Vl=new Y,Ep=new ie,Kh=new ie,Cp=new ie,Gi=class extends $e{constructor(t=new Ri){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new mn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sc(e,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new da(n,3,0,!1)),Vr.setAttribute("uv",new da(n,2,3,!1))}this.geometry=Vr,this.material=t,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&De('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),L0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-Xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Wl(Hl.set(-.5,-.5,0),Xr,o,Wr,s,r),Wl(Zo.set(.5,-.5,0),Xr,o,Wr,s,r),Wl(Vl.set(.5,.5,0),Xr,o,Wr,s,r),Ep.set(0,0),Kh.set(1,0),Cp.set(1,1);let a=t.ray.intersectTriangle(Hl,Zo,Vl,!1,qo);if(a===null&&(Wl(Zo.set(-.5,.5,0),Xr,o,Wr,s,r),Kh.set(0,1),a=t.ray.intersectTriangle(Hl,Vl,Zo,!1,qo),a===null))return;let l=t.ray.origin.distanceTo(qo);l<t.near||l>t.far||e.push({distance:l,point:qo.clone(),uv:Ms.getInterpolation(qo,Hl,Zo,Vl,Ep,Kh,Cp,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Wl(i,t,e,n,s,r){Yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ko.x=r*Yr.x-s*Yr.y,Ko.y=s*Yr.x+r*Yr.y):Ko.copy(Yr),i.copy(t),i.x+=Ko.x,i.y+=Ko.y,i.applyMatrix4(L0)}var _s=new Y,Zh=new Y,Xl=new Y,Yl=new Y,qs=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zh.copy(t).add(e).multiplyScalar(.5),Xl.copy(e).sub(t).normalize(),Yl.copy(this.origin).sub(Zh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xl),a=Yl.dot(this.direction),l=-Yl.dot(Xl),c=Yl.lengthSq(),u=Math.abs(1-o*o),p,f,d,m;if(u>0)if(p=o*l-a,f=o*a-l,m=r*u,p>=0)if(f>=-m)if(f<=m){let y=1/u;p*=y,f*=y,d=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f<=-m?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c):f<=m?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Zh).addScaledVector(Xl,f),d}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,p=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,v=n.x-o.x,b=n.y-o.y,S=n.z-o.z,M=Math.abs(l),T=Math.abs(c),h=Math.abs(u),x,_,P,A,L,O,z,E,k,G,K,vt;if(M>=T&&M>=h?(P=l,O=p,k=m,vt=v,l>=0?(x=c,_=u,A=f,L=d,z=y,E=g,G=b,K=S):(x=u,_=c,A=d,L=f,z=g,E=y,G=S,K=b)):T>=h?(P=c,O=f,k=y,vt=b,c>=0?(x=u,_=l,A=d,L=p,z=g,E=m,G=S,K=v):(x=l,_=u,A=p,L=d,z=m,E=g,G=v,K=S)):(P=u,O=d,k=g,vt=S,u>=0?(x=l,_=c,A=p,L=f,z=m,E=y,G=v,K=b):(x=c,_=l,A=f,L=p,z=y,E=m,G=b,K=v)),P===0)return null;let tt=x/P,F=_/P,I=1/P,yt=A-tt*O,bt=L-F*O,$=z-tt*k,lt=E-F*k,ht=G-tt*vt,Gt=K-F*vt,q=ht*lt-Gt*$,Ht=yt*Gt-bt*ht,se=$*bt-lt*yt;if(s){if(q<0||Ht<0||se<0)return null}else if((q<0||Ht<0||se<0)&&(q>0||Ht>0||se>0))return null;let Bt=q+Ht+se;if(Bt===0)return null;let le=I*(q*O+Ht*k+se*vt);return(Bt>0?le<0:le>0)?null:this.at(le/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rp=new Le,mr=new qs,ql=new ws,Pp=new Y,Kl=new Y,Zl=new Y,$l=new Y,$h=new Y,Jl=new Y,Ip=new Y,jl=new Y,Qt=class extends $e{constructor(t=new mn,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Jl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],p=r[l];u!==0&&($h.fromBufferAttribute(p,t),o?Jl.addScaledVector($h,u):Jl.addScaledVector($h.sub(e),u))}e.add(Jl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(r),mr.copy(t.ray).recast(t.near),!(ql.containsPoint(mr.origin)===!1&&(mr.intersectSphere(ql,Pp)===null||mr.origin.distanceToSquared(Pp)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),mr.copy(t.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],v=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=b,T=S;M<T;M+=3){let h=a.getX(M),x=a.getX(M+1),_=a.getX(M+2);s=Ql(this,v,t,n,c,u,p,h,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,v=y;g<v;g+=3){let b=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=Ql(this,o,t,n,c,u,p,b,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],v=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=b,T=S;M<T;M+=3){let h=M,x=M+1,_=M+2;s=Ql(this,v,t,n,c,u,p,h,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,v=y;g<v;g+=3){let b=g,S=g+1,M=g+2;s=Ql(this,o,t,n,c,u,p,b,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function cx(i,t,e,n,s,r,o,a){let l;if(t.side===ti?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vn,a),l===null)return null;jl.copy(a),jl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jl);return c<e.near||c>e.far?null:{distance:c,point:jl.clone(),object:i}}function Ql(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Kl),i.getVertexPosition(l,Zl),i.getVertexPosition(c,$l);let u=cx(i,t,e,n,Kl,Zl,$l,Ip);if(u){let p=new Y;Ms.getBarycoord(Ip,Kl,Zl,$l,p),s&&(u.uv=Ms.getInterpolatedAttribute(s,a,l,c,p,new ie)),r&&(u.uv1=Ms.getInterpolatedAttribute(r,a,l,c,p,new ie)),o&&(u.normal=Ms.getInterpolatedAttribute(o,a,l,c,p,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Y,materialIndex:0};Ms.getNormal(Kl,Zl,$l,f.normal),u.face=f,u.barycoord=p}return u}var xr=class extends jn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Zn,u=Zn,p,f){super(null,o,a,l,c,u,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class extends Un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new Le,Lp=new Le,tc=[],Dp=new os,ux=new Le,$o=new Qt,Jo=new ws,Je=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ux)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Dp.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(Dp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Jo.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),Lp.multiplyMatrices(n,qr),$o.matrixWorld=Lp,$o.raycast(t,tc);for(let o=0,a=tc.length;o<a;o++){let l=tc[o];l.instanceId=r,l.object=this,e.push(l)}tc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,eu,Wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gr=new ws,hx=new ie(.5,.5),ec=new Y,as=class{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],p=r[5],f=r[6],d=r[7],m=r[8],y=r[9],g=r[10],v=r[11],b=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,d-u,v-m,T-b).normalize(),s[1].setComponents(c+o,d+u,v+m,T+b).normalize(),s[2].setComponents(c+a,d+p,v+y,T+S).normalize(),s[3].setComponents(c-a,d-p,v-y,T-S).normalize(),n)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,v-g,T-M).normalize();else if(s[4].setComponents(c-l,d-f,v-g,T-M).normalize(),e===Oi)s[5].setComponents(c+l,d+f,v+g,T+M).normalize();else if(e===to)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(t){gr.center.set(0,0,0);let e=hx.distanceTo(t.center);return gr.radius=.7071067811865476+e,gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ec.x=s.normal.x>0?t.max.x:t.min.x,ec.y=s.normal.y>0?t.max.y:t.min.y,ec.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ec)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Np=new Le,wc=class i{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Np,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new as),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oo=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fp=new Le,of=new qs,nc=new ws,ic=new Y,yr=class extends $e{constructor(t=new mn,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,t.ray.intersectsSphere(nc)===!1)return;Fp.copy(s).invert(),of.copy(t.ray).applyMatrix4(Fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,y=d;m<y;m++){let g=c.getX(m);ic.fromBufferAttribute(p,g),Up(ic,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let m=f,y=d;m<y;m++)ic.fromBufferAttribute(p,m),Up(ic,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Up(i,t,e,n,s,r,o){let a=of.distanceSqToPoint(i);if(a<e){let l=new Y;of.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pa=class extends jn{constructor(t=[],e=Sr,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vn=class extends jn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends jn{constructor(t,e,n=es,s,r,o,a=Zn,l=Zn,c,u=Ss,p=1){if(u!==Ss&&u!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends Ts{constructor(t,e=es,n=Sr,s,r,o=Zn,a=Zn,l,c=Ss){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ee=class i extends mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],p=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(p,2));function m(y,g,v,b,S,M,T,h,x,_,P){let A=M/x,L=T/_,O=M/2,z=T/2,E=h/2,k=x+1,G=_+1,K=0,vt=0,tt=new Y;for(let F=0;F<G;F++){let I=F*L-z;for(let yt=0;yt<k;yt++){let bt=yt*A-O;tt[y]=bt*b,tt[g]=I*S,tt[v]=E,c.push(tt.x,tt.y,tt.z),tt[y]=0,tt[g]=0,tt[v]=h>0?1:-1,u.push(tt.x,tt.y,tt.z),p.push(yt/x),p.push(1-F/_),K+=1}}for(let F=0;F<_;F++)for(let I=0;I<x;I++){let yt=f+I+k*F,bt=f+I+k*(F+1),$=f+(I+1)+k*(F+1),lt=f+(I+1)+k*F;l.push(yt,bt,lt),l.push(bt,$,lt),vt+=6}a.addGroup(d,vt,P),d+=vt,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sn=class i extends mn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],f=[],d=[],m=0,y=[],g=n/2,v=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function b(){let M=new Y,T=new Y,h=0,x=(e-t)/n;for(let _=0;_<=r;_++){let P=[],A=_/r,L=A*(e-t)+t;for(let O=0;O<=s;O++){let z=O/s,E=z*l+a,k=Math.sin(E),G=Math.cos(E);T.x=L*k,T.y=-A*n+g,T.z=L*G,p.push(T.x,T.y,T.z),M.set(k,x,G).normalize(),f.push(M.x,M.y,M.z),d.push(z,1-A),P.push(m++)}y.push(P)}for(let _=0;_<s;_++)for(let P=0;P<r;P++){let A=y[P][_],L=y[P+1][_],O=y[P+1][_+1],z=y[P][_+1];(t>0||P!==0)&&(u.push(A,L,z),h+=3),(e>0||P!==r-1)&&(u.push(L,O,z),h+=3)}c.addGroup(v,h,0),v+=h}function S(M){let T=m,h=new ie,x=new Y,_=0,P=M===!0?t:e,A=M===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),m++;let L=m;for(let O=0;O<=s;O++){let E=O/s*l+a,k=Math.cos(E),G=Math.sin(E);x.x=P*G,x.y=g*A,x.z=P*k,p.push(x.x,x.y,x.z),f.push(0,A,0),h.x=k*.5+.5,h.y=G*.5*A+.5,d.push(h.x,h.y),m++}for(let O=0;O<s;O++){let z=T+O,E=L+O;M===!0?u.push(E,E+1,z):u.push(E+1,E,z),_+=3}c.addGroup(v,_,M===!0?1:2),v+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class i extends sn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ie:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new Le;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(We(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(We(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ao=class extends Pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ie){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*p+this.aX,c=f*p+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends ao{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,p){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+p)+(l-a)/p;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Op=new Y,zp=new Y,Jh=new Hf,jh=new Hf,Qh=new Hf,Ac=class extends Pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(zp.subVectors(s[0],s[1]).add(s[0]),c=zp);let p=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Op.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Op),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Jh.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,m,y,g),jh.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,m,y,g),Qh.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),jh.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),Qh.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return n.set(Jh.calc(l),jh.calc(l),Qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function fx(i,t){let e=1-i;return e*e*t}function dx(i,t){return 2*(1-i)*i*t}function px(i,t){return i*i*t}function na(i,t,e,n){return fx(i,t)+dx(i,e)+px(i,n)}function mx(i,t){let e=1-i;return e*e*e*t}function gx(i,t){let e=1-i;return 3*e*e*i*t}function vx(i,t){return 3*(1-i)*i*i*t}function xx(i,t){return i*i*i*t}function ia(i,t,e,n,s){return mx(i,t)+gx(i,e)+vx(i,n)+xx(i,s)}var xa=class extends Pi{constructor(t=new ie,e=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends Pi{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends Pi{constructor(t=new ie,e=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ie){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ie){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends Pi{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Pi{constructor(t=new ie,e=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ie){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends Pi{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ie){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Bp(a,l.x,c.x,u.x,p.x),Bp(a,l.y,c.y,u.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ie().fromArray(s))}return this}},kp=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Ac,CubicBezierCurve:xa,CubicBezierCurve3:Ec,EllipseCurve:ao,LineCurve:ya,LineCurve3:Cc,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Rc,SplineCurve:Ma}),Pc=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new kp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ba=class extends Pc{constructor(t){super(),this.type="Path",this.currentPoint=new ie,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ya(this.currentPoint.clone(),new ie(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new ie(t,e),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xa(this.currentPoint.clone(),new ie(t,e),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ao(t,e,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lo=class extends ba{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ba().fromJSON(s))}return this}};function yx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=D0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=wx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,p=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>p&&(p=m)}c=Math.max(u-a,p-l),c=c!==0?32767/c:0}return Sa(r,o,e,a,l,c,0),o}function D0(i,t,e,n,s){let r;if(s===Fx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gp(o/n|0,i[o],i[o+1],r);return r&&co(r,r.next)&&(Ta(r),r=r.next),r}function _r(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(co(e,e.next)||Cn(e.prev,e,e.next)===0)){if(Ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Rx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mx(i,n,s,r):_x(i)){t.push(l.i,i.i,c.i),Ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bx(_r(i),t),Sa(i,t,e,n,s,r,2)):o===2&&Sx(i,t,e,n,s,r):Sa(_r(i),t,e,n,s,r,1);break}}}function _x(i){let t=i.prev,e=i,n=i.next;if(Cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),p=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=p&&m.y<=d&&jo(s,a,r,l,o,c,m.x,m.y)&&Cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Mx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,p=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,p,f),y=Math.max(a,l,c),g=Math.max(u,p,f),v=af(d,m,t,e,n),b=af(y,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=v&&M&&M.z<=b;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&jo(a,u,l,p,c,f,S.x,S.y)&&Cn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&jo(a,u,l,p,c,f,M.x,M.y)&&Cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=v;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&jo(a,u,l,p,c,f,S.x,S.y)&&Cn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&jo(a,u,l,p,c,f,M.x,M.y)&&Cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!co(n,s)&&F0(n,e,e.next,s)&&wa(n,s)&&wa(s,n)&&(t.push(n.i,e.i,s.i),Ta(e),Ta(e.next),e=i=s),e=e.next}while(e!==i);return _r(e)}function Sx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lx(o,a)){let l=U0(o,a);o=_r(o,o.next),l=_r(l,l.next),Sa(o,t,e,n,s,r,0),Sa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function wx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=D0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ix(c))}s.sort(Tx);for(let r=0;r<s.length;r++)e=Ax(s[r],e);return e}function Tx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ax(i,t){let e=Ex(i,t);if(!e)return t;let n=U0(e,i);return _r(n,n.next),_r(e,e.next)}function Ex(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(co(i,e))return e;do{if(co(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&N0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);wa(e,i)&&(p<u||p===u&&(e.x>o.x||e.x===o.x&&Cx(o,e)))&&(o=e,u=p)}e=e.next}while(e!==a);return o}function Cx(i,t){return Cn(i.prev,i,t.prev)<0&&Cn(t.next,i,i.next)<0}function Rx(i,t,e,n){let s=i;do s.z===0&&(s.z=af(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Px(s)}function Px(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function af(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ix(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function N0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&N0(i,t,e,n,s,r,o,a)}function Lx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dx(i,t)&&(wa(i,t)&&wa(t,i)&&Nx(i,t)&&(Cn(i.prev,i,t.prev)||Cn(i,t.prev,t))||co(i,t)&&Cn(i.prev,i,i.next)>0&&Cn(t.prev,t,t.next)>0)}function Cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function co(i,t){return i.x===t.x&&i.y===t.y}function F0(i,t,e,n){let s=rc(Cn(i,t,e)),r=rc(Cn(i,t,n)),o=rc(Cn(e,n,i)),a=rc(Cn(e,n,t));return!!(s!==r&&o!==a||s===0&&sc(i,e,t)||r===0&&sc(i,n,t)||o===0&&sc(e,i,n)||a===0&&sc(e,t,n))}function sc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rc(i){return i>0?1:i<0?-1:0}function Dx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&F0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wa(i,t){return Cn(i.prev,i,i.next)<0?Cn(i,t,i.next)>=0&&Cn(i,i.prev,t)>=0:Cn(i,t,i.prev)<0||Cn(i,i.next,t)<0}function Nx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function U0(i,t){let e=lf(i.i,i.x,i.y),n=lf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gp(i,t,e,n){let s=lf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cf=class{static triangulate(t,e,n=2){return yx(t,e,n)}},jr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hp(t),Vp(n,t);let o=t.length;e.forEach(Hp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vp(n,e[l]);let a=cf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ze=class i extends mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,p=t/a,f=e/l,d=[],m=[],y=[],g=[];for(let v=0;v<u;v++){let b=v*f-o;for(let S=0;S<c;S++){let M=S*p-r;m.push(M,-b,0),y.push(0,0,1),g.push(S/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<a;b++){let S=b+c*v,M=b+c*(v+1),T=b+1+c*(v+1),h=b+1+c*v;d.push(S,M,h),d.push(M,T,h)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Aa=class i extends mn{constructor(t=new lo([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function c(u){let p=s.length/3,f=u.extractPoints(e),d=f.shape,m=f.holes;jr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,v=m.length;g<v;g++){let b=m[g];jr.isClockWise(b)===!0&&(m[g]=b.reverse())}let y=jr.triangulateShape(d,m);for(let g=0,v=m.length;g<v;g++){let b=m[g];d=d.concat(b)}for(let g=0,v=d.length;g<v;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,v=y.length;g<v;g++){let b=y[g],S=b[0]+p,M=b[1]+p,T=b[2]+p;n.push(S,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ux(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ux(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ii=class i extends mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],p=new Y,f=new Y,d=[],m=[],y=[],g=[];for(let v=0;v<=n;v++){let b=[],S=v/n,M=o+S*a,T=t*Math.cos(M),h=Math.sqrt(t*t-T*T),x=0;v===0&&o===0?x=.5/e:v===n&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let P=_/e,A=s+P*r;p.x=-h*Math.cos(A),p.y=T,p.z=h*Math.sin(A),m.push(p.x,p.y,p.z),f.copy(p).normalize(),y.push(f.x,f.y,f.z),g.push(P+x,1-S),b.push(c++)}u.push(b)}for(let v=0;v<n;v++)for(let b=0;b<e;b++){let S=u[v][b+1],M=u[v][b],T=u[v+1][b],h=u[v+1][b+1];(v!==0||o>0)&&d.push(S,M,h),(v!==n-1||l<Math.PI)&&d.push(M,T,h)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wp(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function li(i){let t={};for(let e=0;e<i.length;e++){let n=Tr(i[e]);for(let s in n)t[s]=n[s]}return t}function Wp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ox(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tn.workingColorSpace}var O0={clone:Tr,merge:li},zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zx,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=Ox(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new cn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ic=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var we=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lc=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dc=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mr=class extends ki{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Kt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sf:r=t,a=2*e-n;break;case rf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sf:o=t,l=2*n-e;break;case rf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,v=-f*g+2*f*y-f*m,b=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*y+.5*m,M=d*g-d*y;for(let T=0;T!==a;++T)r[T]=v*o[u+T]+b*o[c+T]+S*o[l+T]+M*o[p+T];return r}},Fc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),p=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*u;return r}},Uc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oc=class extends Ks{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],v=d*f+m*2,b=p[v],S=p[v+1],M=t*f+m*2,T=u[M],h=u[M+1],x=Gx(n,e,b,T,s);r[m]=z0(x,y,S,h,g)}return r}};function z0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=z0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=kx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oc(t.settings)&&(n.settings={inTangents:Kr(t.settings.inTangents,Array),outTangents:Kr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break;case ef:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return ef}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oc(this.settings)&&(Xp(this.settings.inTangents,t),Xp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oc(this.settings)&&(Yp(this.settings.inTangents,t),Yp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){De("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Iv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,f=p-n,d=p+n;for(let m=0;m!==n;++m){let y=e[p+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=yc;var Zs=class extends Li{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=sa;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};zc.prototype.ValueTypeName="color";var Bc=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};Bc.prototype.ValueTypeName="number";var kc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ea=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Li{constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=sa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};Gc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],m=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},B0=new Hc,Vc=class{constructor(t){this.manager=t!==void 0?t:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ca=class extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tf=new Le,qp=new Y,Kp=new Y,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qp.setFromMatrixPosition(t.matrixWorld),e.position.copy(qp),Kp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===to||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ac=new Y,lc=new Sn,rs=new Y,Pa=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ac,lc,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ac,lc,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ys=new Y,Zp=new ie,$p=new ie,Hn=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,Zp,$p),e.subVectors($p,Zp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uf=class extends Ra{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},ho=class extends uo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},br=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hf=class extends Ra{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fo=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new hf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hi=class extends mn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zr=-90,$r=1,po=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Zr,$r,t,e);s.layers=this.layers,this.add(s);let r=new Hn(Zr,$r,t,e);r.layers=this.layers,this.add(r);let o=new Hn(Zr,$r,t,e);o.layers=this.layers,this.add(o);let a=new Hn(Zr,$r,t,e);a.layers=this.layers,this.add(a);let l=new Hn(Zr,$r,t,e);l.layers=this.layers,this.add(l);let c=new Hn(Zr,$r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wc=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wf="\\[\\]\\.:\\/",Hx=new RegExp("["+Wf+"]","g"),Xf="[^"+Wf+"]",Vx="[^"+Wf.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",Xf),Xx=/(WCOD+)?/.source.replace("WCOD",Vx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xf),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xf),Kx=new RegExp("^"+Wx+Xx+Yx+qx+"$"),Zx=["material","materials","bones","map"],ff=class{constructor(t,e,n){let s=n||bn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},bn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(t){let e=Kx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=ff;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cw=new Float32Array(1);var Jp=new Le,Ia=class{constructor(t,e,n=0,s=1/0){this.ray=new qs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new so,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):De("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jp),this}intersectObject(t,e=!0,n=[]){return df(t,this,n,e),n.sort(jp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)df(t[s],this,n,e);return n.sort(jp),n}};function jp(i,t){return i.distance-t.distance}function df(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)df(r[o],t,e,!0)}}var mo=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(We(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Jf=class Jf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Jf.prototype.isMatrix2=!0;var pf=Jf;var La=class extends ts{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Yf(i,t,e,n){let s=$x(n);switch(e){case If:return i*t;case eu:return i*t/s.components*s.byteLength;case nu:return i*t/s.components*s.byteLength;case Qs:return i*t*2/s.components*s.byteLength;case iu:return i*t*2/s.components*s.byteLength;case Lf:return i*t*3/s.components*s.byteLength;case ns:return i*t*4/s.components*s.byteLength;case su:return i*t*4/s.components*s.byteLength;case za:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ou:case lu:return Math.max(i,16)*Math.max(t,8)/4;case ru:case au:return Math.max(i,8)*Math.max(t,8)/2;case cu:case uu:case fu:case du:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hu:case Ha:case pu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Su:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Au:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ru:case Pu:case Iu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lu:case Du:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Va:case Nu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $x(i){switch(i){case ai:case Ef:return{byteLength:1,components:1};case yo:case Cf:case Di:return{byteLength:2,components:1};case Qc:case tu:return{byteLength:2,components:4};case es:case jc:case Wi:return{byteLength:4,components:1};case Rf:case Pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function am(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jx(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,u);else{p.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<p.length;d++){let m=p[f],y=p[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,p[f]=y)}p.length=f+1;for(let d=0,m=p.length;d<m;d++){let y=p[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,e1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r1=`#ifdef USE_AOMAP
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
#endif`,o1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a1=`#ifdef USE_BATCHING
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
#endif`,l1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,d1=`#ifdef USE_BUMPMAP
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b1=`#define PI 3.141592653589793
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
} // validated`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B1=`#ifdef USE_GRADIENTMAP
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
}`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z1=`PhysicalMaterial material;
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
#endif`,$1=`uniform sampler2D dfgLUT;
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
}`,J1=`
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ty=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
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
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,My=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qy=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform float backgroundBlurriness;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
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
}`,r_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,y_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,T_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Qx,alphahash_pars_fragment:t1,alphamap_fragment:e1,alphamap_pars_fragment:n1,alphatest_fragment:i1,alphatest_pars_fragment:s1,aomap_fragment:r1,aomap_pars_fragment:o1,batching_pars_vertex:a1,batching_vertex:l1,begin_vertex:c1,beginnormal_vertex:u1,bsdfs:h1,iridescence_fragment:f1,bumpmap_pars_fragment:d1,clipping_planes_fragment:p1,clipping_planes_pars_fragment:m1,clipping_planes_pars_vertex:g1,clipping_planes_vertex:v1,color_fragment:x1,color_pars_fragment:y1,color_pars_vertex:_1,color_vertex:M1,common:b1,defaultnormal_vertex:S1,displacementmap_pars_vertex:w1,displacementmap_vertex:T1,emissivemap_fragment:A1,emissivemap_pars_fragment:E1,colorspace_fragment:C1,colorspace_pars_fragment:R1,envmap_fragment:P1,envmap_common_pars_fragment:I1,envmap_pars_fragment:L1,envmap_pars_vertex:D1,envmap_physical_pars_fragment:W1,envmap_vertex:N1,fog_vertex:F1,fog_pars_vertex:U1,fog_fragment:O1,fog_pars_fragment:z1,gradientmap_pars_fragment:B1,lightmap_pars_fragment:k1,lights_lambert_fragment:G1,lights_lambert_pars_fragment:H1,lights_pars_begin:V1,lights_toon_fragment:X1,lights_toon_pars_fragment:Y1,lights_phong_fragment:q1,lights_phong_pars_fragment:K1,lights_physical_fragment:Z1,lights_physical_pars_fragment:$1,lights_fragment_begin:J1,lights_fragment_maps:j1,lights_fragment_end:Q1,lightprobes_pars_fragment:ty,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:sy,map_fragment:ry,map_pars_fragment:oy,map_particle_fragment:ay,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:uy,morphinstance_vertex:hy,morphcolor_vertex:fy,morphnormal_vertex:dy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:vy,normal_pars_fragment:xy,normal_pars_vertex:yy,normal_vertex:_y,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ty,opaque_fragment:Ay,packing:Ey,premultiplied_alpha_fragment:Cy,project_vertex:Ry,dithering_fragment:Py,dithering_pars_fragment:Iy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:Fy,shadowmap_vertex:Uy,shadowmask_pars_fragment:Oy,skinbase_vertex:zy,skinning_pars_vertex:By,skinning_vertex:ky,skinnormal_vertex:Gy,specularmap_fragment:Hy,specularmap_pars_fragment:Vy,tonemapping_fragment:Wy,tonemapping_pars_fragment:Xy,transmission_fragment:Yy,transmission_pars_fragment:qy,uv_pars_fragment:Ky,uv_pars_vertex:Zy,uv_vertex:$y,worldpos_vertex:Jy,background_vert:jy,background_frag:Qy,backgroundCube_vert:t_,backgroundCube_frag:e_,cube_vert:n_,cube_frag:i_,depth_vert:s_,depth_frag:r_,distance_vert:o_,distance_frag:a_,equirect_vert:l_,equirect_frag:c_,linedashed_vert:u_,linedashed_frag:h_,meshbasic_vert:f_,meshbasic_frag:d_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:v_,meshnormal_vert:x_,meshnormal_frag:y_,meshphong_vert:__,meshphong_frag:M_,meshphysical_vert:b_,meshphysical_frag:S_,meshtoon_vert:w_,meshtoon_frag:T_,points_vert:A_,points_frag:E_,shadow_vert:C_,shadow_frag:R_,sprite_vert:P_,sprite_frag:I_},me={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},us={basic:{uniforms:li([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:li([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:li([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:li([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:li([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:li([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:li([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:li([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:li([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:li([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:li([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:li([me.common,me.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:li([me.lights,me.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};us.physical={uniforms:li([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Uu={r:0,b:0,g:0},L_=new Le,lm=new Oe;lm.set(-1,0,0,0,1,0,0,0,1);function D_(i,t,e,n,s,r){let o=new Kt(0),a=s===!0?0:1,l,c,u=null,p=0,f=null;function d(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let M=b.backgroundBlurriness>0;S=t.get(S,M)}return S}function m(b){let S=!1,M=d(b);M===null?g(o,a):M&&M.isColor&&(g(M,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new Qt(new Ee(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Tr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,h,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lm),c.material.toneMapped=tn.getTransfer(M.colorSpace)!==dn,(u!==M||p!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Qt(new ze(2,2),new Ce({name:"BackgroundMaterial",uniforms:Tr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=tn.getTransfer(M.colorSpace)!==dn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,p=M.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,S){b.getRGB(Uu,Vf(i)),e.buffers.color.setClear(Uu.r,Uu.g,Uu.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,g(o,a)},render:m,addToRenderList:y,dispose:v}}function N_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(L,O,z,E,k){let G=!1,K=p(L,E,z,O);r!==K&&(r=K,c(r.object)),G=d(L,E,z,k),G&&m(L,E,z,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(L,O,z,E),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function p(L,O,z,E){let k=E.wireframe===!0,G=n[O.id];G===void 0&&(G={},n[O.id]=G);let K=L.isInstancedMesh===!0?L.id:0,vt=G[K];vt===void 0&&(vt={},G[K]=vt);let tt=vt[z.id];tt===void 0&&(tt={},vt[z.id]=tt);let F=tt[k];return F===void 0&&(F=f(l()),tt[k]=F),F}function f(L){let O=[],z=[],E=[];for(let k=0;k<e;k++)O[k]=0,z[k]=0,E[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:z,attributeDivisors:E,object:L,attributes:{},index:null}}function d(L,O,z,E){let k=r.attributes,G=O.attributes,K=0,vt=z.getAttributes();for(let tt in vt)if(vt[tt].location>=0){let I=k[tt],yt=G[tt];if(yt===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(yt=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(yt=L.instanceColor)),I===void 0||I.attribute!==yt||yt&&I.data!==yt.data)return!0;K++}return r.attributesNum!==K||r.index!==E}function m(L,O,z,E){let k={},G=O.attributes,K=0,vt=z.getAttributes();for(let tt in vt)if(vt[tt].location>=0){let I=G[tt];I===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(I=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(I=L.instanceColor));let yt={};yt.attribute=I,I&&I.data&&(yt.data=I.data),k[tt]=yt,K++}r.attributes=k,r.attributesNum=K,r.index=E}function y(){let L=r.newAttributes;for(let O=0,z=L.length;O<z;O++)L[O]=0}function g(L){v(L,0)}function v(L,O){let z=r.newAttributes,E=r.enabledAttributes,k=r.attributeDivisors;z[L]=1,E[L]===0&&(i.enableVertexAttribArray(L),E[L]=1),k[L]!==O&&(i.vertexAttribDivisor(L,O),k[L]=O)}function b(){let L=r.newAttributes,O=r.enabledAttributes;for(let z=0,E=O.length;z<E;z++)O[z]!==L[z]&&(i.disableVertexAttribArray(z),O[z]=0)}function S(L,O,z,E,k,G,K){K===!0?i.vertexAttribIPointer(L,O,z,k,G):i.vertexAttribPointer(L,O,z,E,k,G)}function M(L,O,z,E){y();let k=E.attributes,G=z.getAttributes(),K=O.defaultAttributeValues;for(let vt in G){let tt=G[vt];if(tt.location>=0){let F=k[vt];if(F===void 0&&(vt==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),vt==="instanceColor"&&L.instanceColor&&(F=L.instanceColor)),F!==void 0){let I=F.normalized,yt=F.itemSize,bt=t.get(F);if(bt===void 0)continue;let $=bt.buffer,lt=bt.type,ht=bt.bytesPerElement,Gt=lt===i.INT||lt===i.UNSIGNED_INT||F.gpuType===jc;if(F.isInterleavedBufferAttribute){let q=F.data,Ht=q.isInterleavedBuffer===!0?q.stride:q.itemSize,se=F.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let Bt=0;Bt<tt.locationSize;Bt++)v(tt.location+Bt,q.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Bt=0;Bt<tt.locationSize;Bt++)g(tt.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Bt=0;Bt<tt.locationSize;Bt++)S(tt.location+Bt,yt/tt.locationSize,lt,I,Ht*ht,(se+yt/tt.locationSize*Bt)*ht,Gt)}else{if(F.isInstancedBufferAttribute){for(let q=0;q<tt.locationSize;q++)v(tt.location+q,F.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let q=0;q<tt.locationSize;q++)g(tt.location+q);i.bindBuffer(i.ARRAY_BUFFER,$);for(let q=0;q<tt.locationSize;q++)S(tt.location+q,yt/tt.locationSize,lt,I,yt*ht,yt/tt.locationSize*q*ht,Gt)}}else if(K!==void 0){let I=K[vt];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(tt.location,I);break;case 3:i.vertexAttrib3fv(tt.location,I);break;case 4:i.vertexAttrib4fv(tt.location,I);break;default:i.vertexAttrib1fv(tt.location,I)}}}}b()}function T(){P();for(let L in n){let O=n[L];for(let z in O){let E=O[z];for(let k in E){let G=E[k];for(let K in G)u(G[K].object),delete G[K];delete E[k]}}delete n[L]}}function h(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let z in O){let E=O[z];for(let k in E){let G=E[k];for(let K in G)u(G[K].object),delete G[K];delete E[k]}}delete n[L.id]}function x(L){for(let O in n){let z=n[O];for(let E in z){let k=z[E];if(k[L.id]===void 0)continue;let G=k[L.id];for(let K in G)u(G[K].object),delete G[K];delete k[L.id]}}}function _(L){for(let O in n){let z=n[O],E=L.isInstancedMesh===!0?L.id:0,k=z[E];if(k!==void 0){for(let G in k){let K=k[G];for(let vt in K)u(K[vt].object),delete K[vt];delete k[G]}delete z[E],Object.keys(z).length===0&&delete n[O]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:h,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function F_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function U_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ns&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ai&&x!==Wi&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),h=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:h}}function O_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ei,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||n!==0||s;return s=f,n=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=u(p,f,0)},this.setState=function(p,f,d){let m=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,v=i.get(p);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let b=r?0:n,S=b*4,M=v.clippingState||null;l.value=M,M=u(m,f,S,d);for(let T=0;T!==S;++T)M[T]=e[T];v.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,f,d,m){let y=p!==null?p.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let v=d+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<v)&&(g=new Float32Array(v));for(let S=0,M=d;S!==y;++S,M+=4)o.copy(p[S]).applyMatrix4(b,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Ya=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:As});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Es&&(e.minFilter=Dn),new po(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},k0=256,z_=3,B_=20,cm=256,um=16,k_=3,G_=new Y,H_=new Kt,zu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new po(1,10,null),this._boxMesh=new Qt(new Ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=G_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(H_));let g=new po(n,s,u);return g.position.copy(a),g.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(k0,Bf(t))}_fromTexture(t,e){t.mapping===Sr||t.mapping===xo?this._setSize(t.image.length===0?k0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=G0(t,!1,!1),n=Math.log2(t)-z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=G0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Sr||t.mapping===xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=H0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=W_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/um);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-k_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(cm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function G0(i,t,e){return new Ya(i,{minFilter:Es,generateMipmaps:t,type:Di,colorSpace:ra,depthBuffer:e})}function qa(i,t,e){return new Ce({name:i,uniforms:t,vertexShader:Ye.cube_vert,fragmentShader:e,side:ti,blending:As,depthTest:!1,depthWrite:!1})}function V_(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cm}u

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
	`)}function W_(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`)}function X_(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B_}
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
	`)}function H0(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function V0(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Y_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Zc||d===$c)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new Ya(m.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Zc||d===$c,y=d===Sr||d===xo;if(m||y){let g=e.get(f),v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new zu(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let b=f.image;return m&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new zu(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===Zc?f.mapping=Sr:d===$c&&(f.mapping=xo),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function q_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qo("WebGLRenderer: "+n+" extension not supported."),s}}}function K_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function p(m){let y=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let b=y!==null?y.array.length:g.array.length/3-1,S=g.count>=65535?fa:ha,M=new S(Math.ceil(b/3)*6,1),T=M.array;if(y!==null){let x=y.array;v=y.version;for(let _=0,P=0;_<b;_+=3){let A=x[_+0],L=x[_+1],O=x[_+2];T[P++]=A,T[P++]=L,T[P++]=L,T[P++]=O,T[P++]=O,T[P++]=A}}else{v=g.version;for(let x=0,_=0;x<b;x+=3){let P=x+0,A=x+1,L=x+2;T[_++]=P,T[_++]=A,T[_++]=A,T[_++]=L,T[_++]=L,T[_++]=P}}M.version=v;let h=r.get(m);h&&t.remove(h),r.set(m,M)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&p(m)}else p(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Z_(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,p*o,d),e.update(f,n,d))}function u(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:De("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J_(i,t,e){let n=new WeakMap,s=new cn;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==p){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let M=a.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let h=new Float32Array(M*T*4*p),x=new ca(h,M,T,p);x.type=Wi,x.needsUpdate=!0;let _=S*4;for(let A=0;A<p;A++){let L=g[A],O=v[A],z=b[A],E=M*T*4*A;for(let k=0;k<L.count;k++){let G=k*_;d===!0&&(s.fromBufferAttribute(L,k),h[E+G+0]=s.x,h[E+G+1]=s.y,h[E+G+2]=s.z,h[E+G+3]=0),m===!0&&(s.fromBufferAttribute(O,k),h[E+G+4]=s.x,h[E+G+5]=s.y,h[E+G+6]=s.z,h[E+G+7]=0),y===!0&&(s.fromBufferAttribute(z,k),h[E+G+8]=s.x,h[E+G+9]=s.y,h[E+G+10]=s.z,h[E+G+11]=z.itemSize===4?s.w:1)}}f={count:p,texture:x,size:new ie(M,T)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function j_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Q_={[_f]:"LINEAR_TONE_MAPPING",[Mf]:"REINHARD_TONE_MAPPING",[bf]:"CINEON_TONE_MAPPING",[Ua]:"ACES_FILMIC_TONE_MAPPING",[wf]:"AGX_TONE_MAPPING",[Tf]:"NEUTRAL_TONE_MAPPING",[Sf]:"CUSTOM_TONE_MAPPING"};function t2(i,t,e,n,s,r){let o=new Qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new mn;u.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new He([0,2,0,0,2,0],2));let p=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qt(u,p),d=new br(-1,1,1,-1,0,1),m=null,y=null,g=!1,v,b=null,S=[],M=!1;this.setSize=function(T,h){o.setSize(T,h),a!==null&&a.setSize(T,h),l!==null&&l.setSize(T,h);for(let x=0;x<S.length;x++){let _=S[x];_.setSize&&_.setSize(T,h)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let h=o.width,x=o.height;S.length>0&&a===null&&(a=new Qn(h,x,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(h,x,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&S.some(P=>P.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new Ts(h,x),r===!0&&(c.format=Cs,c.type=wr)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let P=0;P<S.length;P++){let A=S[P];A.setSize&&A.setSize(h,x),_&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,h){if(g||T.toneMapping===Vi&&S.length===0)return!1;if(b=h,h!==null){let x=h.width,_=h.height;(o.width!==x||o.height!==_)&&this.setSize(x,_)}return M===!1&&T.setRenderTarget(o),v=T.toneMapping,T.toneMapping=Vi,!0},this.hasRenderPass=function(){return M},this.end=function(T,h){T.toneMapping=v,g=!0;let x=o,_=a;for(let P=0;P<S.length;P++){let A=S[P];A.enabled!==!1&&(A.render(T,_,x,h),A.needsSwap!==!1&&(x=_,_=_===a?l:a))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,p.defines={},tn.getTransfer(m)===dn&&(p.defines.SRGB_TRANSFER="");let P=Q_[y];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(b),T.render(f,d),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var hm=new jn,fm=new Ts(1,1),dm=new ma(1),pm=new ca,mm=new bc,gm=new pa,W0=[],X0=[],Y0=new Float32Array(16),q0=new Float32Array(9),K0=new Float32Array(4);function bo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=W0[s];if(r===void 0&&(r=new Float32Array(s),W0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ku(i,t){let e=X0[t];e===void 0&&(e=new Int32Array(t),X0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2fv(this.addr,t),Xn(e,t)}}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Wn(e,t))return;i.uniform3fv(this.addr,t),Xn(e,t)}}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4fv(this.addr,t),Xn(e,t)}}function r2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;K0.set(n),i.uniformMatrix2fv(this.addr,!1,K0),Xn(e,n)}}function o2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;q0.set(n),i.uniformMatrix3fv(this.addr,!1,q0),Xn(e,n)}}function a2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;Y0.set(n),i.uniformMatrix4fv(this.addr,!1,Y0),Xn(e,n)}}function l2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2iv(this.addr,t),Xn(e,t)}}function u2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3iv(this.addr,t),Xn(e,t)}}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4iv(this.addr,t),Xn(e,t)}}function f2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2uiv(this.addr,t),Xn(e,t)}}function p2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3uiv(this.addr,t),Xn(e,t)}}function m2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4uiv(this.addr,t),Xn(e,t)}}function Gu(i){return i.version===0&&(i.compareFunction=Ff,i.needsUpdate=!0),i}function g2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gu(fm):r=hm,e.setTexture2D(t||r,s)}function v2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mm,s)}function x2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gu(dm):r=gm,e.setTextureCube(t||r,s)}function y2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pm,s)}function _2(i){switch(i){case 5126:return e2;case 35664:return n2;case 35665:return i2;case 35666:return s2;case 35674:return r2;case 35675:return o2;case 35676:return a2;case 5124:case 35670:return l2;case 35667:case 35671:return c2;case 35668:case 35672:return u2;case 35669:case 35673:return h2;case 5125:return f2;case 36294:return d2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return g2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return x2;case 36289:case 36303:case 36311:case 36292:return y2}}function M2(i,t){i.uniform1fv(this.addr,t)}function b2(i,t){let e=bo(t,this.size,2);i.uniform2fv(this.addr,e)}function S2(i,t){let e=bo(t,this.size,3);i.uniform3fv(this.addr,e)}function w2(i,t){let e=bo(t,this.size,4);i.uniform4fv(this.addr,e)}function T2(i,t){let e=bo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A2(i,t){let e=bo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E2(i,t){let e=bo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C2(i,t){i.uniform1iv(this.addr,t)}function R2(i,t){i.uniform2iv(this.addr,t)}function P2(i,t){i.uniform3iv(this.addr,t)}function I2(i,t){i.uniform4iv(this.addr,t)}function L2(i,t){i.uniform1uiv(this.addr,t)}function D2(i,t){i.uniform2uiv(this.addr,t)}function N2(i,t){i.uniform3uiv(this.addr,t)}function F2(i,t){i.uniform4uiv(this.addr,t)}function U2(i,t,e){let n=this.cache,s=t.length,r=ku(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),Xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gu(fm):o=hm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function O2(i,t,e){let n=this.cache,s=t.length,r=ku(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),Xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mm,r[o])}function z2(i,t,e){let n=this.cache,s=t.length,r=ku(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),Xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gu(dm):o=gm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function B2(i,t,e){let n=this.cache,s=t.length,r=ku(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),Xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pm,r[o])}function k2(i){switch(i){case 5126:return M2;case 35664:return b2;case 35665:return S2;case 35666:return w2;case 35674:return T2;case 35675:return A2;case 35676:return E2;case 5124:case 35670:return C2;case 35667:case 35671:return R2;case 35668:case 35672:return P2;case 35669:case 35673:return I2;case 5125:return L2;case 36294:return D2;case 36295:return N2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return B2}}var td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_2(e.type)}},ed=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k2(e.type)}},nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jf=/(\w+)(\])?(\[|\.)?/g;function Z0(i,t){i.seq.push(t),i.map[t.id]=t}function G2(i,t,e){let n=i.name,s=n.length;for(jf.lastIndex=0;;){let r=jf.exec(n),o=jf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Z0(e,c===void 0?new td(a,i,t):new ed(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new nd(a),Z0(e,p)),e=p}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);G2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var H2=37297,V2=0;function W2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var J0=new Oe;function X2(i){tn._getMatrix(J0,tn.workingColorSpace,i);let t=`mat3( ${J0.elements.map(e=>e.toFixed(4))} )`;switch(tn.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case dn:return[t,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function j0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+W2(i.getShaderSource(t),a)}else return r}function Y2(i,t){let e=X2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q2={[_f]:"Linear",[Mf]:"Reinhard",[bf]:"Cineon",[Ua]:"ACESFilmic",[wf]:"AgX",[Tf]:"Neutral",[Sf]:"Custom"};function K2(i,t){let e=q2[t];return e===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ou=new Y;function Z2(){tn.getLuminanceCoefficients(Ou);let i=Ou.x.toFixed(4),t=Ou.y.toFixed(4),e=Ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function J2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xa(i){return i!==""}function Q0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(i){return i.replace(Q2,tM)}function tM(i,t){let e=Ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return id(e)}var eM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function em(i){return i.replace(eM,nM)}function nM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var iM={[Da]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function sM(i){return iM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rM={[xo]:"ENVMAP_MODE_REFRACTION"};function oM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aM={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[v0]:"ENVMAP_BLENDING_ADD"};function lM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":aM[i.combine]||"ENVMAP_BLENDING_NONE"}function cM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oM(e),p=lM(e),f=$2(e),d=J2(r),m=s.createProgram(),y,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xa).join(`
`),g.length>0&&(g+=`
`)):(y=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),g=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Ye.tonemapping_pars_fragment:"",e.toneMapping!==Vi?K2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Y2("linearToOutputTexel",e.outputColorSpace),Z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),o=id(o),o=Q0(o,e),o=tm(o,e),a=id(a),a=Q0(a,e),a=tm(a,e),o=em(o),a=em(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Of?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=v+y+o,S=v+g+a,M=$0(s,s.VERTEX_SHADER,b),T=$0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function h(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(T)||"",E=L.trim(),k=O.trim(),G=z.trim(),K=!0,vt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let tt=j0(s,M,"vertex"),F=j0(s,T,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+E+`
`+tt+`
`+F)}else E!==""?Ie("WebGLProgram: Program Info Log:",E):(k===""||G==="")&&(vt=!1);vt&&(A.diagnostics={runnable:K,programLog:E,vertexShader:{log:k,prefix:y},fragmentShader:{log:G,prefix:g}})}s.deleteShader(M),s.deleteShader(T),x=new Mo(s,m),_=j2(s,m)}let x;this.getUniforms=function(){return x===void 0&&h(this),x};let _;this.getAttributes=function(){return _===void 0&&h(this),_};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,H2)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var uM=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rd(t),e.set(t,n)),n}},rd=class{constructor(t){this.id=uM++,this.code=t,this.usedTimes=0}};function hM(i){return i===Qs||i===Ha||i===Va}function fM(i,t,e,n,s,r){let o=new so,a=new sd,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,P,A,L,O){let z=A.fog,E=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=t.get(x.envMap||k,G),vt=f[x.type],tt=n.precision;x.precision!==null&&(tt=n.getMaxPrecision(x.precision),tt!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",tt,"instead."));let F=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,I=F!==void 0?F.length:0,yt=0;E.morphAttributes.position!==void 0&&(yt=1),E.morphAttributes.normal!==void 0&&(yt=2),E.morphAttributes.color!==void 0&&(yt=3);let bt,$,lt,ht;if(vt){let j=us[vt];bt=j.vertexShader,$=j.fragmentShader}else{bt=x.vertexShader,$=x.fragmentShader;let j=a.getVertexShaderStage(x),Q=a.getFragmentShaderStage(x);a.update(x,j,Q),lt=j.id,ht=Q.id}let Gt=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),Ht=L.isInstancedMesh===!0,se=L.isBatchedMesh===!0,Bt=!!x.map,le=!!x.matcap,$t=!!K,Ot=$t&&K.isPMREMTexture===!0,Vt=!!x.aoMap,ce=!!x.lightMap,fe=!!x.bumpMap&&x.wireframe===!1,te=!!x.normalMap,re=!!x.displacementMap,kt=!!x.emissiveMap,de=!!x.metalnessMap,qt=!!x.roughnessMap,Me=x.anisotropy>0,J=x.clearcoat>0,_e=x.diffuseRoughness>0,ye=x.dispersion>0,ne=x.retroreflectivity>0,zt=x.iridescence>0,wt=x.sheen>0,Wt=x.transmission>0,jt=Me&&!!x.anisotropyMap,N=J&&!!x.clearcoatMap,w=J&&!!x.clearcoatNormalMap,H=J&&!!x.clearcoatRoughnessMap,at=_e&&!!x.diffuseRoughnessMap,ft=zt&&!!x.iridescenceMap,Lt=zt&&!!x.iridescenceThicknessMap,Ft=wt&&!!x.sheenColorMap,xt=wt&&!!x.sheenRoughnessMap,Et=!!x.specularMap,Dt=!!x.specularColorMap,V=!!x.specularIntensityMap,Rt=Wt&&!!x.transmissionMap,W=Wt&&!!x.thicknessMap,D=!!x.gradientMap,U=!!x.alphaMap,X=x.alphaTest>0,dt=!!x.alphaHash,Z=!!x.extensions,it=Vi;x.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(it=i.toneMapping);let gt=Ot?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Nt={shaderID:vt,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:$,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:tt,batching:se,batchingColor:se&&L._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&L.instanceColor!==null,instancingMorph:Ht&&L.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:tn.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:le,envMap:$t,envMapMode:$t&&K.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?gt.length-1:null,envMapSize:Ot?gt[0].width:null,aoMap:Vt,lightMap:ce,bumpMap:fe,normalMap:te,displacementMap:re,emissiveMap:kt,normalMapObjectSpace:te&&x.normalMapType===_0,normalMapTangentSpace:te&&x.normalMapType===_o,packedNormalMap:te&&x.normalMapType===_o&&hM(x.normalMap.format),metalnessMap:de,roughnessMap:qt,anisotropy:Me,anisotropyMap:jt,clearcoat:J,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:_e,diffuseRoughnessMap:at,dispersion:ye,retroreflection:ne,iridescence:zt,iridescenceMap:ft,iridescenceThicknessMap:Lt,sheen:wt,sheenColorMap:Ft,sheenRoughnessMap:xt,specularMap:Et,specularColorMap:Dt,specularIntensityMap:V,transmission:Wt,transmissionMap:Rt,thicknessMap:W,gradientMap:D,opaque:x.transparent===!1&&x.blending===vo&&x.alphaToCoverage===!1,alphaMap:U,alphaTest:X,alphaHash:dt,combine:x.combine,mapUv:Bt&&d(x.map.channel),aoMapUv:Vt&&d(x.aoMap.channel),lightMapUv:ce&&d(x.lightMap.channel),bumpMapUv:fe&&d(x.bumpMap.channel),normalMapUv:te&&d(x.normalMap.channel),displacementMapUv:re&&d(x.displacementMap.channel),emissiveMapUv:kt&&d(x.emissiveMap.channel),metalnessMapUv:de&&d(x.metalnessMap.channel),roughnessMapUv:qt&&d(x.roughnessMap.channel),anisotropyMapUv:jt&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:xt&&d(x.sheenRoughnessMap.channel),specularMapUv:Et&&d(x.specularMap.channel),specularColorMapUv:Dt&&d(x.specularColorMap.channel),specularIntensityMapUv:V&&d(x.specularIntensityMap.channel),transmissionMapUv:Rt&&d(x.transmissionMap.channel),thicknessMapUv:W&&d(x.thicknessMap.channel),alphaMapUv:U&&d(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(te||Me),vertexNormals:!!E.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(Bt||U),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||E.attributes.normal===void 0&&te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:q,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:yt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:O.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&tn.getTransfer(x.map.colorSpace)===dn,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&tn.getTransfer(x.emissiveMap.colorSpace)===dn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xe,flipSided:x.side===ti,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Z&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z&&x.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function y(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)_.push(P),_.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(_,x),v(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function g(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function v(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let _=f[x.type],P;if(_){let A=us[_];P=O0.clone(A.uniforms)}else P=x.uniforms;return P}function S(x,_){let P=u.get(_);return P!==void 0?++P.usedTimes:(P=new cM(i,_,x,s),c.push(P),u.set(_,P)),P}function M(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function h(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:b,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:h}}function dM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function im(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,y,g,v){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:v},i[t]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=m,b.materialVariant=o(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=g,b.group=v),t++,b}function l(f,d,m,y,g,v,b){b.reversedDepth===!0&&(g=-g);let S=a(f,d,m,y,g,v);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(f,d,m,y,g,v){let b=a(f,d,m,y,g,v);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function u(f,d){e.length>1&&e.sort(f||pM),n.length>1&&n.sort(d||im),s.length>1&&s.sort(d||im)}function p(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function mM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sm,i.set(n,[o])):s>=r.length?(o=new sm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Kt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function vM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xM=0;function yM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _M(i){let t=new gM,e=vM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let s=new Y,r=new Le,o=new Le;function a(c){let u=0,p=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,m=0,y=0,g=0,v=0,b=0,S=0,M=0,T=0,h=0,x=0,_=0,P=0,A=0;c.sort(yM);for(let O=0,z=c.length;O<z;O++){let E=c[O],k=E.color,G=E.intensity,K=E.distance,vt=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Qs?vt=E.shadow.map.texture:vt=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=k.r*G,p+=k.g*G,f+=k.b*G;else if(E.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(E.sh.coefficients[tt],G);A++}else if(E.isSunLight){let tt=t.get(E);if(tt.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,I=e.get(E);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=I,n.sunShadowMap[m]=vt;let yt=F.getViewportCount();for(let bt=0;bt<yt;bt++)n.sunShadowMatrix[y+bt]=F.getMatrix(bt),n.sunShadowCascade[y+bt]=F._cascadeData[bt];y+=yt,m++}n.sun[d]=tt,d++}else if(E.isDirectionalLight){let tt=t.get(E);if(tt.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,I=e.get(E);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,n.directionalShadow[g]=I,n.directionalShadowMap[g]=vt,n.directionalShadowMatrix[g]=E.shadow.matrix,T++}n.directional[g]=tt,g++}else if(E.isSpotLight){let tt=t.get(E);tt.position.setFromMatrixPosition(E.matrixWorld),tt.color.copy(k).multiplyScalar(G),tt.distance=K,tt.coneCos=Math.cos(E.angle),tt.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),tt.decay=E.decay,n.spot[b]=tt;let F=E.shadow;if(E.map&&(n.spotLightMap[_]=E.map,_++,F.updateMatrices(E),E.castShadow&&P++),n.spotLightMatrix[b]=F.matrix,E.castShadow){let I=e.get(E);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,n.spotShadow[b]=I,n.spotShadowMap[b]=vt,x++}b++}else if(E.isRectAreaLight){let tt=t.get(E);tt.color.copy(k).multiplyScalar(G),tt.halfWidth.set(E.width*.5,0,0),tt.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=tt,S++}else if(E.isPointLight){let tt=t.get(E);if(tt.color.copy(E.color).multiplyScalar(E.intensity),tt.distance=E.distance,tt.decay=E.decay,E.castShadow){let F=E.shadow,I=e.get(E);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,I.shadowCameraNear=F.camera.near,I.shadowCameraFar=F.camera.far,n.pointShadow[v]=I,n.pointShadowMap[v]=vt,n.pointShadowMatrix[v]=E.shadow.matrix,h++}n.point[v]=tt,v++}else if(E.isHemisphereLight){let tt=t.get(E);tt.skyColor.copy(E.color).multiplyScalar(G),tt.groundColor.copy(E.groundColor).multiplyScalar(G),n.hemi[M]=tt,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==v||L.spotLength!==b||L.rectAreaLength!==S||L.hemiLength!==M||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==h||L.numSpotShadows!==x||L.numSpotMaps!==_||L.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=b,n.rectArea.length=S,n.point.length=v,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=h,n.pointShadowMap.length=h,n.pointShadowMatrix.length=h,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,L.sunLength=d,L.directionalLength=g,L.pointLength=v,L.spotLength=b,L.rectAreaLength=S,L.hemiLength=M,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=h,L.numSpotShadows=x,L.numSpotMaps=_,L.numLightProbes=A,n.version=xM++)}function l(c,u){let p=0,f=0,d=0,m=0,y=0,g=0,v=u.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let M=c[b];if(M.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(v),p++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),f++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(v),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),m++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(v),o.identity(),r.copy(M.matrixWorld),r.premultiply(v),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(v),d++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:n}}function rm(i){let t=new _M(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function MM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rm(i),t.set(s,[a])):r>=o.length?(a=new rm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`,wM=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],TM=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],om=new Le,Wa=new Y,Qf=new Y;function AM(i,t,e){let n=new as,s=new ie,r=new ie,o=new cn,a=new Lc,l=new Dc,c={},u=e.maxTextureSize,p={[Vn]:ti,[ti]:Vn,[Xe]:Xe},f=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:bM,fragmentShader:SM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new mn;m.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let v=this.type;this.render=function(h,x,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||h.length===0)return;this.type===e0&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(As),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=v!==this.type;z&&x.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(k=>k.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,k=h.length;E<k;E++){let G=h[E],K=G.shadow;if(K===void 0){Ie("WebGLShadowMap:",G,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let vt=K.getFrameExtents();s.multiply(vt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/vt.x),s.x=r.x*vt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/vt.y),s.y=r.y*vt.y,K.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=tt,K.map===null||z===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===go){if(G.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Qn(s.x,s.y,{format:Qs,type:Di,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),K.map.texture.name=G.name+".shadowMap",K.map.depthTexture=new Ts(s.x,s.y,Wi),K.map.depthTexture.name=G.name+".shadowMapDepth",K.map.depthTexture.format=Ss,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Zn,K.map.depthTexture.magFilter=Zn}else G.isPointLight?(K.map=new Ya(s.x),K.map.depthTexture=new ma(s.x,es)):(K.map=new Qn(s.x,s.y),K.map.depthTexture=new Ts(s.x,s.y,es)),K.map.depthTexture.name=G.name+".shadowMap",K.map.depthTexture.format=Ss,this.type===Da?(K.map.depthTexture.compareFunction=tt?Nf:Df,K.map.depthTexture.minFilter=Dn,K.map.depthTexture.magFilter=Dn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Zn,K.map.depthTexture.magFilter=Zn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let F=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();G.isPointLight!==!0&&K.updateMatrices(G,_);let I=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:_.layers;for(let yt=0;yt<F;yt++){let bt=K.getCamera(yt);if(G.isPointLight){let $=K.camera,lt=K.matrix,ht=G.distance||$.far;ht!==$.far&&($.far=ht,$.updateProjectionMatrix()),Wa.setFromMatrixPosition(G.matrixWorld),$.position.copy(Wa),Qf.copy($.position),Qf.add(wM[yt]),$.up.copy(TM[yt]),$.lookAt(Qf),$.updateMatrixWorld(),lt.makeTranslation(-Wa.x,-Wa.y,-Wa.z),om.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K._frustum.setFromProjectionMatrix(om,$.coordinateSystem,$.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(K.map),i.clear());let $=K.getViewport(yt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(o)}n=K.getFrustum(yt),M(x,_,bt,G,I,this.type)}K.isPointLightShadow!==!0&&this.type===go&&b(K,_),K.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,L)};function b(h,x){let _=t.update(y);f.defines.VSM_SAMPLES!==h.blurSamples&&(f.defines.VSM_SAMPLES=h.blurSamples,d.defines.VSM_SAMPLES=h.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),h.mapPass===null?h.mapPass=new Qn(s.x,s.y,{format:Qs,type:Di}):(h.mapPass.width!==h.map.width||h.mapPass.height!==h.map.height)&&h.mapPass.setSize(h.map.width,h.map.height),f.uniforms.shadow_pass.value=h.map.depthTexture,f.uniforms.resolution.value.set(h.map.width,h.map.height),f.uniforms.radius.value=h.radius,i.setRenderTarget(h.mapPass),i.clear(),i.renderBufferDirect(x,null,_,f,y,null),d.uniforms.shadow_pass.value=h.mapPass.texture,d.uniforms.resolution.value.set(h.map.width,h.map.height),d.uniforms.radius.value=h.radius,i.setRenderTarget(h.map),i.clear(),i.renderBufferDirect(x,null,_,d,y,null)}function S(h,x,_,P){let A=null,L=_.isPointLight===!0?h.customDistanceMaterial:h.customDepthMaterial;if(L!==void 0)A=L;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=A.uuid,z=x.uuid,E=c[O];E===void 0&&(E={},c[O]=E);let k=E[z];k===void 0&&(k=A.clone(),E[z]=k,x.addEventListener("dispose",T)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,P===go?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:p[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=_}return A}function M(h,x,_,P,A,L){if(h.visible===!1)return;if(h.layers.test(A)&&(h.isMesh||h.isLine||h.isPoints)&&(h.castShadow||h.receiveShadow&&L===go)&&(!h.frustumCulled||h.intersectsFrustum(n))){h.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,h.matrixWorld);let E=t.update(h),k=h.material;if(Array.isArray(k)){let G=E.groups;for(let K=0,vt=G.length;K<vt;K++){let tt=G[K],F=k[tt.materialIndex];if(F&&F.visible){let I=S(h,F,P,L);h.onBeforeShadow(i,h,x,_,E,I,tt),i.renderBufferDirect(_,null,E,I,h,tt),h.onAfterShadow(i,h,x,_,E,I,tt)}}}else if(k.visible){let G=S(h,k,P,L);h.onBeforeShadow(i,h,x,_,E,G,null),i.renderBufferDirect(_,null,E,G,h,null),h.onAfterShadow(i,h,x,_,E,G,null)}}let z=h.children;for(let E=0,k=z.length;E<k;E++)M(z[E],x,_,P,A,L)}function T(h){h.target.removeEventListener("dispose",T);for(let _ in c){let P=c[_],A=h.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function EM(i,t){function e(){let V=!1,Rt=new cn,W=null,D=new cn(0,0,0,0);return{setMask:function(U){W!==U&&!V&&(i.colorMask(U,U,U,U),W=U)},setLocked:function(U){V=U},setClear:function(U,X,dt,Z,it){it===!0&&(U*=Z,X*=Z,dt*=Z),Rt.set(U,X,dt,Z),D.equals(Rt)===!1&&(i.clearColor(U,X,dt,Z),D.copy(Rt))},reset:function(){V=!1,W=null,D.set(-1,0,0,0)}}}function n(){let V=!1,Rt=!1,W=null,D=null,U=null;return{setReversed:function(X){if(Rt!==X){let dt=t.get("EXT_clip_control");X?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),Rt=X;let Z=U;U=null,this.setClear(Z)}},getReversed:function(){return Rt},setTest:function(X){X?q(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(X){W!==X&&!V&&(i.depthMask(X),W=X)},setFunc:function(X){if(Rt&&(X=P0[X]),D!==X){switch(X){case hc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}D=X}},setLocked:function(X){V=X},setClear:function(X){U!==X&&(U=X,Rt&&(X=1-X),i.clearDepth(X))},reset:function(){V=!1,W=null,D=null,U=null,Rt=!1}}}function s(){let V=!1,Rt=null,W=null,D=null,U=null,X=null,dt=null,Z=null,it=null;return{setTest:function(gt){V||(gt?q(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(gt){Rt!==gt&&!V&&(i.stencilMask(gt),Rt=gt)},setFunc:function(gt,Nt,j){(W!==gt||D!==Nt||U!==j)&&(i.stencilFunc(gt,Nt,j),W=gt,D=Nt,U=j)},setOp:function(gt,Nt,j){(X!==gt||dt!==Nt||Z!==j)&&(i.stencilOp(gt,Nt,j),X=gt,dt=Nt,Z=j)},setLocked:function(gt){V=gt},setClear:function(gt){it!==gt&&(i.clearStencil(gt),it=gt)},reset:function(){V=!1,Rt=null,W=null,D=null,U=null,X=null,dt=null,Z=null,it=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},p={},f={},d=new WeakMap,m=[],y=null,g=!1,v=null,b=null,S=null,M=null,T=null,h=null,x=null,_=new Kt(0,0,0),P=0,A=!1,L=null,O=null,z=null,E=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,vt=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),K=vt>=1):tt.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),K=vt>=2);let F=null,I={},yt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),$=new cn().fromArray(yt),lt=new cn().fromArray(bt);function ht(V,Rt,W,D){let U=new Uint8Array(4),X=i.createTexture();i.bindTexture(V,X),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<W;dt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,D,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(Rt+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return X}let Gt={};Gt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Qr),fe(!1),te(mf),q(i.CULL_FACE),Vt(As);function q(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Ht(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function se(V,Rt){return f[V]!==Rt?(i.bindFramebuffer(V,Rt),f[V]=Rt,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Rt),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Bt(V,Rt){let W=m,D=!1;if(V){W=d.get(Rt),W===void 0&&(W=[],d.set(Rt,W));let U=V.textures;if(W.length!==U.length||W[0]!==i.COLOR_ATTACHMENT0){for(let X=0,dt=U.length;X<dt;X++)W[X]=i.COLOR_ATTACHMENT0+X;W.length=U.length,D=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,D=!0);D&&i.drawBuffers(W)}function le(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let $t={[ls]:i.FUNC_ADD,[n0]:i.FUNC_SUBTRACT,[i0]:i.FUNC_REVERSE_SUBTRACT};$t[s0]=i.MIN,$t[r0]=i.MAX;let Ot={[qc]:i.ZERO,[Na]:i.ONE,[o0]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[h0]:i.SRC_ALPHA_SATURATE,[u0]:i.DST_COLOR,[l0]:i.DST_ALPHA,[a0]:i.ONE_MINUS_SRC_COLOR,[xf]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[c0]:i.ONE_MINUS_DST_ALPHA,[f0]:i.CONSTANT_COLOR,[d0]:i.ONE_MINUS_CONSTANT_COLOR,[p0]:i.CONSTANT_ALPHA,[m0]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(V,Rt,W,D,U,X,dt,Z,it,gt){if(V===As){g===!0&&(Ht(i.BLEND),g=!1);return}if(g===!1&&(q(i.BLEND),g=!0),V!==Yc){if(V!==v||gt!==A){if((b!==ls||T!==ls)&&(i.blendEquation(i.FUNC_ADD),b=ls,T=ls),gt)switch(V){case vo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.ONE,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",V);break}else switch(V){case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gf:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vf:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",V);break}S=null,M=null,h=null,x=null,_.set(0,0,0),P=0,v=V,A=gt}return}U=U||Rt,X=X||W,dt=dt||D,(Rt!==b||U!==T)&&(i.blendEquationSeparate($t[Rt],$t[U]),b=Rt,T=U),(W!==S||D!==M||X!==h||dt!==x)&&(i.blendFuncSeparate(Ot[W],Ot[D],Ot[X],Ot[dt]),S=W,M=D,h=X,x=dt),(Z.equals(_)===!1||it!==P)&&(i.blendColor(Z.r,Z.g,Z.b,it),_.copy(Z),P=it),v=V,A=!1}function ce(V,Rt){V.side===Xe?Ht(i.CULL_FACE):q(i.CULL_FACE);let W=V.side===ti;Rt&&(W=!W),fe(W),V.blending===vo&&V.transparent===!1?Vt(As):Vt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let D=V.stencilWrite;a.setTest(D),D&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),kt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(V){L!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),L=V)}function te(V){V!==Qp?(q(i.CULL_FACE),V!==O&&(V===mf?i.cullFace(i.BACK):V===t0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),O=V}function re(V){V!==z&&(K&&i.lineWidth(V),z=V)}function kt(V,Rt,W){V?(q(i.POLYGON_OFFSET_FILL),(E!==Rt||k!==W)&&(E=Rt,k=W,o.getReversed()&&(Rt=-Rt,W=-W),i.polygonOffset(Rt,W))):Ht(i.POLYGON_OFFSET_FILL)}function de(V){V?q(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function qt(V){V===void 0&&(V=i.TEXTURE0+G-1),F!==V&&(i.activeTexture(V),F=V)}function Me(V,Rt,W){W===void 0&&(F===null?W=i.TEXTURE0+G-1:W=F);let D=I[W];D===void 0&&(D={type:void 0,texture:void 0},I[W]=D),(D.type!==V||D.texture!==Rt)&&(F!==W&&(i.activeTexture(W),F=W),i.bindTexture(V,Rt||Gt[V]),D.type=V,D.texture=Rt)}function J(){let V=I[F];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(V){De("WebGLState:",V)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(V){De("WebGLState:",V)}}function ne(){try{i.texSubImage2D(...arguments)}catch(V){De("WebGLState:",V)}}function zt(){try{i.texSubImage3D(...arguments)}catch(V){De("WebGLState:",V)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){De("WebGLState:",V)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){De("WebGLState:",V)}}function jt(){try{i.texStorage2D(...arguments)}catch(V){De("WebGLState:",V)}}function N(){try{i.texStorage3D(...arguments)}catch(V){De("WebGLState:",V)}}function w(){try{i.texImage2D(...arguments)}catch(V){De("WebGLState:",V)}}function H(){try{i.texImage3D(...arguments)}catch(V){De("WebGLState:",V)}}function at(V){return p[V]!==void 0?p[V]:i.getParameter(V)}function ft(V,Rt){p[V]!==Rt&&(i.pixelStorei(V,Rt),p[V]=Rt)}function Lt(V){$.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),$.copy(V))}function Ft(V){lt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),lt.copy(V))}function xt(V,Rt){let W=c.get(Rt);W===void 0&&(W=new WeakMap,c.set(Rt,W));let D=W.get(V);D===void 0&&(D=i.getUniformBlockIndex(Rt,V.name),i.uniformBlockBinding(Rt,D,D),W.set(V,D))}function Et(V,Rt,W){let U=c.get(Rt).get(V);l[U]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,U,W),l[U]=W)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},F=null,I={},f={},l={},d=new WeakMap,m=[],y=null,g=!1,v=null,b=null,S=null,M=null,T=null,h=null,x=null,_=new Kt(0,0,0),P=0,A=!1,L=null,O=null,z=null,E=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:Ht,bindFramebuffer:se,drawBuffers:Bt,useProgram:le,setBlending:Vt,setMaterial:ce,setFlipSided:fe,setCullFace:te,setLineWidth:re,setPolygonOffset:kt,setScissorTest:de,activeTexture:qt,bindTexture:Me,unbindTexture:J,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:w,texImage3D:H,pixelStorei:ft,getParameter:at,updateUBOMapping:xt,uniformBlockBinding:Et,texStorage2D:jt,texStorage3D:N,texSubImage2D:ne,texSubImage3D:zt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Wt,scissor:Lt,viewport:Ft,reset:Dt}}function CM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,p=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,w){return g?new OffscreenCanvas(N,w):aa("canvas")}function b(N,w,H){let at=1,ft=jt(N);if((ft.width>H||ft.height>H)&&(at=H/Math.max(ft.width,ft.height)),at<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Lt=Math.floor(at*ft.width),Ft=Math.floor(at*ft.height);f===void 0&&(f=v(Lt,Ft));let xt=w?v(Lt,Ft):f;return xt.width=Lt,xt.height=Ft,xt.getContext("2d").drawImage(N,0,0,Lt,Ft),Ie("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Lt+"x"+Ft+")."),xt}else return"data"in N&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),N;return N}function S(N){return N.generateMipmaps}function M(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function h(N,w,H,at,ft,Lt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ft;at&&(Ft=t.get("EXT_texture_norm16"),Ft||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=w;if(w===i.RED&&(H===i.FLOAT&&(xt=i.R32F),H===i.HALF_FLOAT&&(xt=i.R16F),H===i.UNSIGNED_BYTE&&(xt=i.R8),H===i.UNSIGNED_SHORT&&Ft&&(xt=Ft.R16_EXT),H===i.SHORT&&Ft&&(xt=Ft.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(xt=i.R8UI),H===i.UNSIGNED_SHORT&&(xt=i.R16UI),H===i.UNSIGNED_INT&&(xt=i.R32UI),H===i.BYTE&&(xt=i.R8I),H===i.SHORT&&(xt=i.R16I),H===i.INT&&(xt=i.R32I)),w===i.RG&&(H===i.FLOAT&&(xt=i.RG32F),H===i.HALF_FLOAT&&(xt=i.RG16F),H===i.UNSIGNED_BYTE&&(xt=i.RG8),H===i.UNSIGNED_SHORT&&Ft&&(xt=Ft.RG16_EXT),H===i.SHORT&&Ft&&(xt=Ft.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(xt=i.RG8UI),H===i.UNSIGNED_SHORT&&(xt=i.RG16UI),H===i.UNSIGNED_INT&&(xt=i.RG32UI),H===i.BYTE&&(xt=i.RG8I),H===i.SHORT&&(xt=i.RG16I),H===i.INT&&(xt=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(xt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(xt=i.RGB16UI),H===i.UNSIGNED_INT&&(xt=i.RGB32UI),H===i.BYTE&&(xt=i.RGB8I),H===i.SHORT&&(xt=i.RGB16I),H===i.INT&&(xt=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(xt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(xt=i.RGBA16UI),H===i.UNSIGNED_INT&&(xt=i.RGBA32UI),H===i.BYTE&&(xt=i.RGBA8I),H===i.SHORT&&(xt=i.RGBA16I),H===i.INT&&(xt=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&Ft&&(xt=Ft.RGB16_EXT),H===i.SHORT&&Ft&&(xt=Ft.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(xt=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(xt=i.R11F_G11F_B10F)),w===i.RGBA){let Et=Lt?oa:tn.getTransfer(ft);H===i.FLOAT&&(xt=i.RGBA32F),H===i.HALF_FLOAT&&(xt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(xt=Et===dn?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Ft&&(xt=Ft.RGBA16_EXT),H===i.SHORT&&Ft&&(xt=Ft.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(xt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(xt=i.RGB5_A1)}return(xt===i.R16F||xt===i.R32F||xt===i.RG16F||xt===i.RG32F||xt===i.RGBA16F||xt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function x(N,w){let H;return N?w===null||w===es||w===wr?H=i.DEPTH24_STENCIL8:w===Wi?H=i.DEPTH32F_STENCIL8:w===yo&&(H=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===es||w===wr?H=i.DEPTH_COMPONENT24:w===Wi?H=i.DEPTH_COMPONENT32F:w===yo&&(H=i.DEPTH_COMPONENT16),H}function _(N,w){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Zn&&N.minFilter!==Dn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function P(N){let w=new WeakRef(N);n.get(N).__ref=w,m.add(w),y.register(N,w,w)}function A(N){let w=n.get(N).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function L(N){z(N.target)}function O(N){E(N.target)}function z(N){N.removeEventListener("dispose",L),A(N),G(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&p.delete(N)}function E(N){N.removeEventListener("dispose",O),A(N),vt(N)}function k(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?E(w):z(w))}m.clear(),p.clear()}function G(N){let w=n.get(N);if(w.__webglInit===void 0)return;let H=N.source,at=d.get(H);if(at){let ft=at[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&K(N),Object.keys(at).length===0&&d.delete(H)}n.remove(N)}function K(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let H=N.source,at=d.get(H);delete at[w.__cacheKey],o.memory.textures--}function vt(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=N.depthTexture;if(H&&H.renderTarget===N&&z(H),N.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let Lt=0;Lt<w.__webglFramebuffer[ft].length;Lt++)i.deleteFramebuffer(w.__webglFramebuffer[ft][Lt]);else i.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[ft]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let at=N.textures;for(let ft=0,Lt=at.length;ft<Lt;ft++){let Ft=n.get(at[ft]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(at[ft])}n.remove(N)}let tt=0;function F(){tt=0}function I(){return tt}function yt(N){tt=N}function bt(){let N=tt;return N>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,N}function $(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function lt(N,w){let H=n.get(N);if(N.isVideoTexture&&wt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&H.__version!==N.version){let at=N.image;if(at===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(H,N,w);return}}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function ht(N,w){let H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){ce(H,N,w);return}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function Gt(N,w){let H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){ce(H,N,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function q(N,w){let H=n.get(N);if(N.version>0&&H.__version!==N.version){fe(H,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let Ht={[zi]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},se={[Zn]:i.NEAREST,[x0]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Jc]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},Bt={[b0]:i.NEVER,[Ff]:i.ALWAYS,[S0]:i.LESS,[Df]:i.LEQUAL,[w0]:i.EQUAL,[Nf]:i.GEQUAL,[T0]:i.GREATER,[A0]:i.NOTEQUAL};function le(N,w){if(w.type===Wi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Dn||w.magFilter===Jc||w.magFilter===Oa||w.magFilter===Es||w.minFilter===Dn||w.minFilter===Jc||w.minFilter===Oa||w.minFilter===Es)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Ht[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ht[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ht[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,se[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,se[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Zn||w.minFilter!==Oa&&w.minFilter!==Es||w.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $t(N,w){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",L),P(w));let at=w.source,ft=d.get(at);ft===void 0&&(ft={},d.set(at,ft));let Lt=$(w);if(Lt!==N.__cacheKey){ft[Lt]===void 0&&(ft[Lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ft[Lt].usedTimes++;let Ft=ft[N.__cacheKey];Ft!==void 0&&(ft[N.__cacheKey].usedTimes--,Ft.usedTimes===0&&K(w)),N.__cacheKey=Lt,N.__webglTexture=ft[Lt].texture}return H}function Ot(N,w,H){return Math.floor(Math.floor(N/H)/w)}function Vt(N,w,H,at){let Lt=N.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,at,w.data);else{Lt.sort((V,Rt)=>V.start-Rt.start);let Ft=0;for(let V=1;V<Lt.length;V++){let Rt=Lt[Ft],W=Lt[V],D=Rt.start+Rt.count,U=Ot(W.start,w.width,4),X=Ot(Rt.start,w.width,4);W.start<=D+1&&U===X&&Ot(W.start+W.count-1,w.width,4)===U?Rt.count=Math.max(Rt.count,W.start+W.count-Rt.start):(++Ft,Lt[Ft]=W)}Lt.length=Ft+1;let xt=e.getParameter(i.UNPACK_ROW_LENGTH),Et=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let V=0,Rt=Lt.length;V<Rt;V++){let W=Lt[V],D=Math.floor(W.start/4),U=Math.ceil(W.count/4),X=D%w.width,dt=Math.floor(D/w.width),Z=U,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,X,dt,Z,it,H,at,w.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,xt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function ce(N,w,H){let at=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(at=i.TEXTURE_3D);let ft=$t(N,w),Lt=w.source;e.bindTexture(at,N.__webglTexture,i.TEXTURE0+H);let Ft=n.get(Lt);if(Lt.version!==Ft.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let it=tn.getPrimaries(tn.workingColorSpace),gt=w.colorSpace===Rs?null:tn.getPrimaries(w.colorSpace),Nt=w.colorSpace===Rs||it===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Et=b(w.image,!1,s.maxTextureSize);Et=Wt(w,Et);let Dt=r.convert(w.format,w.colorSpace),V=r.convert(w.type),Rt=h(w.internalFormat,Dt,V,w.normalized,w.colorSpace,w.isVideoTexture);le(at,w);let W,D=w.mipmaps,U=w.isVideoTexture!==!0,X=Ft.__version===void 0||ft===!0,dt=Lt.dataReady,Z=_(w,Et);if(w.isDepthTexture)Rt=x(w.format===Cs,w.type),X&&(U?e.texStorage2D(i.TEXTURE_2D,1,Rt,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,Rt,Et.width,Et.height,0,Dt,V,null));else if(w.isDataTexture)if(D.length>0){U&&X&&e.texStorage2D(i.TEXTURE_2D,Z,Rt,D[0].width,D[0].height);for(let it=0,gt=D.length;it<gt;it++)W=D[it],U?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,W.width,W.height,Dt,V,W.data):e.texImage2D(i.TEXTURE_2D,it,Rt,W.width,W.height,0,Dt,V,W.data);w.generateMipmaps=!1}else U?(X&&e.texStorage2D(i.TEXTURE_2D,Z,Rt,Et.width,Et.height),dt&&Vt(w,Et,Dt,V)):e.texImage2D(i.TEXTURE_2D,0,Rt,Et.width,Et.height,0,Dt,V,Et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Rt,D[0].width,D[0].height,Et.depth);for(let it=0,gt=D.length;it<gt;it++)if(W=D[it],w.format!==ns)if(Dt!==null)if(U){if(dt)if(w.layerUpdates.size>0){let Nt=Yf(W.width,W.height,w.format,w.type);for(let j of w.layerUpdates){let Q=W.data.subarray(j*Nt/W.data.BYTES_PER_ELEMENT,(j+1)*Nt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,j,W.width,W.height,1,Dt,Q)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,W.width,W.height,Et.depth,Dt,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Rt,W.width,W.height,Et.depth,0,W.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,W.width,W.height,Et.depth,Dt,V,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Rt,W.width,W.height,Et.depth,0,Dt,V,W.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{U&&X&&e.texStorage2D(i.TEXTURE_2D,Z,Rt,D[0].width,D[0].height);for(let it=0,gt=D.length;it<gt;it++)W=D[it],w.format!==ns?Dt!==null?U?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,W.width,W.height,Dt,W.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Rt,W.width,W.height,0,W.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,W.width,W.height,Dt,V,W.data):e.texImage2D(i.TEXTURE_2D,it,Rt,W.width,W.height,0,Dt,V,W.data)}else if(w.isDataArrayTexture)if(U){if(X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Rt,Et.width,Et.height,Et.depth),dt)if(w.layerUpdates.size>0){let it=Yf(Et.width,Et.height,w.format,w.type);for(let gt of w.layerUpdates){let Nt=Et.data.subarray(gt*it/Et.data.BYTES_PER_ELEMENT,(gt+1)*it/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,Et.width,Et.height,1,Dt,V,Nt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Dt,V,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,Et.width,Et.height,Et.depth,0,Dt,V,Et.data);else if(w.isData3DTexture)U?(X&&e.texStorage3D(i.TEXTURE_3D,Z,Rt,Et.width,Et.height,Et.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Dt,V,Et.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,Et.width,Et.height,Et.depth,0,Dt,V,Et.data);else if(w.isFramebufferTexture){if(X)if(U)e.texStorage2D(i.TEXTURE_2D,Z,Rt,Et.width,Et.height);else{let it=Et.width,gt=Et.height;for(let Nt=0;Nt<Z;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Rt,it,gt,0,Dt,V,null),it>>=1,gt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),Et.parentNode!==it){it.appendChild(Et),p.add(w),it.onpaint=gt=>{let Nt=gt.changedElements;for(let j of p)Nt.includes(j.image)&&(j.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Et);else{let Nt=i.RGBA,j=i.RGBA,Q=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Nt,j,Q,Et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(D.length>0){if(U&&X){let it=jt(D[0]);e.texStorage2D(i.TEXTURE_2D,Z,Rt,it.width,it.height)}for(let it=0,gt=D.length;it<gt;it++)W=D[it],U?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Dt,V,W):e.texImage2D(i.TEXTURE_2D,it,Rt,Dt,V,W);w.generateMipmaps=!1}else if(U){if(X){let it=jt(Et);e.texStorage2D(i.TEXTURE_2D,Z,Rt,it.width,it.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,V,Et)}else e.texImage2D(i.TEXTURE_2D,0,Rt,Dt,V,Et);S(w)&&w.mipmapsAutoUpdate===!0&&M(at),Ft.__version=Lt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function fe(N,w,H){if(w.image.length!==6)return;let at=$t(N,w),ft=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+H);let Lt=n.get(ft);if(ft.version!==Lt.__version||at===!0){e.activeTexture(i.TEXTURE0+H);let Ft=tn.getPrimaries(tn.workingColorSpace),xt=w.colorSpace===Rs?null:tn.getPrimaries(w.colorSpace),Et=w.colorSpace===Rs||Ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,V=w.image[0]&&w.image[0].isDataTexture,Rt=[];for(let j=0;j<6;j++)!Dt&&!V?Rt[j]=b(w.image[j],!0,s.maxCubemapSize):Rt[j]=V?w.image[j].image:w.image[j],Rt[j]=Wt(w,Rt[j]);let W=Rt[0],D=r.convert(w.format,w.colorSpace),U=r.convert(w.type),X=h(w.internalFormat,D,U,w.normalized,w.colorSpace),dt=w.isVideoTexture!==!0,Z=Lt.__version===void 0||at===!0,it=ft.dataReady,gt=_(w,W);le(i.TEXTURE_CUBE_MAP,w);let Nt;if(w.isDepthTexture){if(X=x(w.format===Cs,w.type),Z)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,W.width,W.height);else for(let j=0;j<6;j++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,X,W.width,W.height,0,D,U,null)}else if(Dt){dt&&Z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,X,W.width,W.height);for(let j=0;j<6;j++){Nt=Rt[j].mipmaps;for(let Q=0;Q<Nt.length;Q++){let _t=Nt[Q];w.format!==ns?D!==null?dt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q,0,0,_t.width,_t.height,D,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q,X,_t.width,_t.height,0,_t.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q,0,0,_t.width,_t.height,D,U,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q,X,_t.width,_t.height,0,D,U,_t.data)}}}else{if(Nt=w.mipmaps,dt&&Z){Nt.length>0&&gt++;let j=jt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,X,j.width,j.height)}for(let j=0;j<6;j++)if(V){dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Rt[j].width,Rt[j].height,D,U,Rt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,X,Rt[j].width,Rt[j].height,0,D,U,Rt[j].data);for(let Q=0;Q<Nt.length;Q++){let et=Nt[Q].image[j].image;dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q+1,0,0,et.width,et.height,D,U,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q+1,X,et.width,et.height,0,D,U,et.data)}}else{dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,D,U,Rt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,X,D,U,Rt[j]);for(let Q=0;Q<Nt.length;Q++){let _t=Nt[Q];dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q+1,0,0,D,U,_t.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q+1,X,D,U,_t.image[j])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Lt.__version=ft.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function te(N,w,H,at,ft,Lt){let Ft=r.convert(H.format,H.colorSpace),xt=r.convert(H.type),Et=h(H.internalFormat,Ft,xt,H.normalized,H.colorSpace),Dt=n.get(w),V=n.get(H);if(V.__renderTarget=w,!Dt.__hasExternalTextures){let Rt=Math.max(1,w.width>>Lt),W=Math.max(1,w.height>>Lt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Lt,Et,Rt,W,w.depth,0,Ft,xt,null):e.texImage2D(ft,Lt,Et,Rt,W,0,Ft,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ft,V.__webglTexture,0,ne(w)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ft,V.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(N,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let at=w.depthTexture,ft=at&&at.isDepthTexture?at.type:null,Lt=x(w.stencilBuffer,ft),Ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;zt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(w),Lt,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(w),Lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,N)}else{let at=w.textures;for(let ft=0;ft<at.length;ft++){let Lt=at[ft],Ft=r.convert(Lt.format,Lt.colorSpace),xt=r.convert(Lt.type),Et=h(Lt.internalFormat,Ft,xt,Lt.normalized,Lt.colorSpace);zt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(w),Et,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(w),Et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(N,w,H){let at=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(w.depthTexture);ft.__renderTarget=w;let Lt=at?w.depthTexture.image[0]:w.depthTexture.image;(!ft.__webglTexture||Lt.width!==w.width||Lt.height!==w.height)&&(Lt.width=w.width,Lt.height=w.height,w.depthTexture.needsUpdate=!0),at?q(w.depthTexture,0):lt(w.depthTexture,0);let Ft=ft.__webglTexture,xt=ne(w),Et=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Dt=w.depthTexture.format===Cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ss)zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,Et,Ft,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,Et,Ft,0);else if(w.depthTexture.format===Cs)zt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,Et,Ft,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,Et,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(N){let w=n.get(N),H=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let at=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),at){let ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,at.removeEventListener("dispose",ft)};at.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=at}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)kt(w.__webglFramebuffer[at],N,at);else N.texture.mipmaps.length>0?kt(w.__webglFramebuffer[0],N,0):kt(w.__webglFramebuffer,N,0);else if(H){w.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[at]),w.__webglDepthbuffer[at]===void 0)w.__webglDepthbuffer[at]=i.createRenderbuffer(),re(w.__webglDepthbuffer[at],N,!1);else{let ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=w.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Lt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),re(w.__webglDepthbuffer,N,!1);else{let ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(N,w,H){let at=n.get(N);w!==void 0&&te(at.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&de(N)}function Me(N){let w=N.texture,H=n.get(N),at=n.get(w);N.addEventListener("dispose",O),P(N);let ft=N.textures,Lt=N.isWebGLCubeRenderTarget===!0,Ft=ft.length>1;if(Ft||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=w.version,o.memory.textures++),Lt){H.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps.length>0){H.__webglFramebuffer[xt]=[];for(let Et=0;Et<w.mipmaps.length;Et++)H.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else H.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)H.__webglFramebuffer[xt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let xt=0,Et=ft.length;xt<Et;xt++){let Dt=n.get(ft[xt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&zt(N)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let xt=0;xt<ft.length;xt++){let Et=ft[xt];H.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[xt]);let Dt=r.convert(Et.format,Et.colorSpace),V=r.convert(Et.type),Rt=h(Et.internalFormat,Dt,V,Et.normalized,Et.colorSpace,N.isXRRenderTarget===!0),W=ne(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,Rt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,H.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),re(H.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),le(i.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)te(H.__webglFramebuffer[xt][Et],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else te(H.__webglFramebuffer[xt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let xt=0,Et=ft.length;xt<Et;xt++){let Dt=ft[xt],V=n.get(Dt),Rt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Rt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,V.__webglTexture),le(Rt,Dt),te(H.__webglFramebuffer,N,Dt,i.COLOR_ATTACHMENT0+xt,Rt,0),S(Dt)&&M(Rt)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,at.__webglTexture),le(xt,w),w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)te(H.__webglFramebuffer[Et],N,w,i.COLOR_ATTACHMENT0,xt,Et);else te(H.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,xt,0);S(w)?M(xt):w.mipmaps.length>0&&i.texParameteri(xt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&de(N)}function J(N){let w=N.textures;for(let H=0,at=w.length;H<at;H++){let ft=w[H];if(S(ft)&&ft.mipmapsAutoUpdate===!0){let Lt=T(N),Ft=n.get(ft).__webglTexture;e.bindTexture(Lt,Ft),M(Lt),e.unbindTexture()}}}let _e=[];function ye(N){if(N.samples>0){if(zt(N)===!1){let w=N.textures,H=N.width,at=N.height,ft=i.COLOR_BUFFER_BIT,Lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(N),xt=w.length>1;if(xt)for(let Dt=0;Dt<w.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Dt=0;Dt<w.length;Dt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Dt]);let V=n.get(w[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,H,at,0,0,H,at,ft,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+Dt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&_e.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Dt=0;Dt<w.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Dt]);let V=n.get(w[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ne(N){return Math.min(s.maxSamples,N.samples)}function zt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(N){let w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function Wt(N,w){let H=N.colorSpace,at=N.format,ft=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==ra&&H!==Rs&&(tn.getTransfer(H)===dn?(at!==ns||ft!==ai)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",H)),w}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=F,this.getTextureUnits=I,this.setTextureUnits=yt,this.setTexture2D=lt,this.setTexture2DArray=ht,this.setTexture3D=Gt,this.setTextureCube=q,this.rebindTextures=qt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=te,this.useMultisampledRTT=zt,this.dispose=k}function RM(i,t){function e(n,s=Rs){let r,o=tn.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ef)return i.BYTE;if(n===Cf)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===Wi)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Lf)return i.RGB;if(n===ns)return i.RGBA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===eu)return i.RED;if(n===nu)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===iu)return i.RG_INTEGER;if(n===su)return i.RGBA_INTEGER;if(n===za||n===Ba||n===ka||n===Ga)if(o===dn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ru||n===ou||n===au||n===lu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ru)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ou)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cu||n===uu||n===hu||n===fu||n===du||n===Ha||n===pu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cu||n===uu)return o===dn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fu)return r.COMPRESSED_R11_EAC;if(n===du)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===pu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mu||n===gu||n===vu||n===xu||n===yu||n===_u||n===Mu||n===bu||n===Su||n===wu||n===Tu||n===Au||n===Eu||n===Cu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_u)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Su)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Au)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cu)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ru||n===Pu||n===Iu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ru)return o===dn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lu||n===Du||n===Va||n===Nu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:PM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new od,v={},b=e.getContextAttributes(),S=null,M=null,T=[],h=[],x=new ie,_=null,P=null,A=new Hn;A.viewport=new cn;let L=new Hn;L.viewport=new cn;let O=[A,L],z=new Wc,E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=T[$];return lt===void 0&&(lt=new ro,T[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=T[$];return lt===void 0&&(lt=new ro,T[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=T[$];return lt===void 0&&(lt=new ro,T[$]=lt),lt.getHandSpace()};function G($){let lt=h.indexOf($.inputSource);if(lt===-1)return;let ht=T[lt];ht!==void 0&&(ht.update($.inputSource,$.frame,c||o),ht.dispatchEvent({type:$.type,data:$.inputSource}))}function K(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",vt);for(let $=0;$<T.length;$++){let lt=h[$];lt!==null&&(h[$]=null,T[$].disconnect(lt))}E=null,k=null,g.reset();for(let $ in v)delete v[$];if(t.setRenderTarget(S),d=null,f=null,p=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",K),s.addEventListener("inputsourceschange",vt),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Gt=null,q=null;b.depth&&(q=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=b.stencil?Cs:Ss,Gt=b.stencil?wr:es);let Ht={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Qn(f.textureWidth,f.textureHeight,{format:ns,type:ai,depthTexture:new Ts(f.textureWidth,f.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Qn(d.framebufferWidth,d.framebufferHeight,{format:ns,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function vt($){for(let lt=0;lt<$.removed.length;lt++){let ht=$.removed[lt],Gt=h.indexOf(ht);Gt>=0&&(h[Gt]=null,T[Gt].disconnect(ht))}for(let lt=0;lt<$.added.length;lt++){let ht=$.added[lt],Gt=h.indexOf(ht);if(Gt===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=h.length){h.push(ht),Gt=Ht;break}else if(h[Ht]===null){h[Ht]=ht,Gt=Ht;break}if(Gt===-1)break}let q=T[Gt];q&&q.connect(ht)}}function tt($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let lt=$.near,ht=$.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),z.near=L.near=A.near=lt,z.far=L.far=A.far=ht,(E!==z.near||k!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),E=z.near,k=z.far),z.layers.mask=$.layers.mask|6,A.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let Gt=$.parent,q=z.cameras;tt(z,Gt);for(let Ht=0;Ht<q.length;Ht++)tt(q[Ht],Gt);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),F($,z,Gt)};function F($,lt,ht){ht===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(ht.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=no*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function($){return v[$]};let I=null;function yt($,lt){if(u=lt.getViewerPose(c||o),m=lt,u!==null){let ht=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Gt=!1;ht.length!==z.cameras.length&&(z.cameras.length=0,Gt=!0);for(let Bt=0;Bt<ht.length;Bt++){let le=ht[Bt],$t=null;if(d!==null)$t=d.getViewport(le);else{let Vt=p.getViewSubImage(f,le);$t=Vt.viewport,Bt===0&&(t.setRenderTargetTextures(M,Vt.colorTexture,Vt.depthStencilTexture),t.setRenderTarget(M))}let Ot=O[Bt];Ot===void 0&&(Ot=new Hn,Ot.layers.enable(Bt),Ot.viewport=new cn,O[Bt]=Ot),Ot.matrix.fromArray(le.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(le.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set($t.x,$t.y,$t.width,$t.height),Bt===0&&(z.matrix.copy(Ot.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Gt===!0&&z.cameras.push(Ot)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Bt=p.getDepthInformation(ht[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(q&&q.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let Bt=0;Bt<ht.length;Bt++){let le=ht[Bt].camera;if(le){let $t=v[le];$t||($t=new ga,v[le]=$t);let Ot=p.getCameraImage(le);$t.sourceTexture=Ot}}}}for(let ht=0;ht<T.length;ht++){let Gt=h[ht],q=T[ht];Gt!==null&&q!==void 0&&q.update(Gt,lt,c||o)}I&&I($,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let bt=new am;bt.setAnimationLoop(yt),this.setAnimationLoop=function($){I=$},this.dispose=function(){}}},LM=new Le,vm=new Oe;vm.set(-1,0,0,0,1,0,0,0,1);function DM(i,t){function e(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,Vf(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,b,S,M){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),p(g,v)):v.isMeshPhongMaterial?(r(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),f(g,v),v.isMeshPhysicalMaterial&&d(g,v,M)):v.isMeshMatcapMaterial?(r(g,v),m(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),y(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?l(g,v,b,S):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,e(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===ti&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,e(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===ti&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,e(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,e(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let b=t.get(v),S=b.envMap,M=b.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(LM.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vm),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,b,S){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*b,g.scale.value=S*.5,v.map&&(g.map.value=v.map,e(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function p(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function f(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function d(g,v,b){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ti&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function y(g,v){let b=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function NM(i,t,e,n){let s={},r={};function o(b,S){let M=S.program;n.uniformBlockBinding(b,M,s[b.id])}function a(b,S){let M=s[b.id];M===void 0&&(m(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",g));let T=S.program;n.updateUBOMapping(b,T);let h=t.render.frame;r[b.id]!==h&&(c(b),r[b.id]=h)}function l(b){let S=i.createBuffer(),M=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(b){let S=s[b.id],M=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let h=0,x=M.length;h<x;h++){let _=M[h];if(Array.isArray(_))for(let P=0,A=_.length;P<A;P++)u(_[P],h,P,T);else u(_,h,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,S,M,T){if(f(b,S,M,T)===!0){let h=b.__offset,x=b.value;if(Array.isArray(x)){let _=0;for(let P=0;P<x.length;P++){let A=x[P],L=y(A,!0);p(A,b.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,h,b.__data)}}function p(b,S,M){typeof b=="number"||typeof b=="boolean"?S[M]=b:b.isMatrix3?(S[M]=b.elements[0],S[M+1]=b.elements[1],S[M+2]=b.elements[2],S[M+3]=0,S[M+4]=b.elements[3],S[M+5]=b.elements[4],S[M+6]=b.elements[5],S[M+7]=0,S[M+8]=b.elements[6],S[M+9]=b.elements[7],S[M+10]=b.elements[8],S[M+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-M),M):b.toArray(S,M)}function f(b,S,M,T){let h=b.value,x=S+"_"+M;if(Array.isArray(h)){T[x]===void 0&&(T[x]=[]);let _=T[x],P=!1;for(let A=0;A<h.length;A++)d(h[A],_,A)===!0&&(P=!0);return P}return d(h,T,x)}function d(b,S,M){if(S[M]===void 0)return typeof b=="number"||typeof b=="boolean"?S[M]=b:ArrayBuffer.isView(b)?S[M]=b.slice():S[M]=b.clone(),!0;{let T=S[M];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return S[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function m(b){let S=b.uniforms,M=0,T=16;for(let x=0,_=S.length;x<_;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,L=P.length;A<L;A++){let O=P[A],z=Array.isArray(O.value)?O.value:[O.value],E=Array.isArray(S[x])||Array.isArray(O.value),k=M;for(let K=0,vt=z.length;K<vt;K++){let tt=z[K],F=y(tt,E),I=M%T,yt=I%F.boundary,bt=I+yt;M+=yt,bt!==0&&T-bt<F.storage&&(M+=T-bt),K===0&&(k=M),M+=F.storage}let G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((M-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let h=M%T;return h>0&&(M+=T-h),b.__size=M,b.__cache={},this}function y(b,S){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(b){let S=b.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function v(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:v}}var FM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function UM(){return cs===null&&(cs=new xr(FM,16,16,Qs,Di),cs.name="DFG_LUT",cs.minFilter=Dn,cs.magFilter=Dn,cs.wrapS=Ci,cs.wrapT=Ci,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var Bu=class{constructor(t={}){let{canvas:e=E0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ai}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=d,g=new Set([su,iu,nu]),v=new Set([ai,es,yo,wr,Qc,tu]),b=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,h=null,x=[],_=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,z=null,E=null,k=null;this._outputColorSpace=an;let G=0,K=0,vt=null,tt=-1,F=null,I=new cn,yt=new cn,bt=null,$=new Kt(0),lt=0,ht=e.width,Gt=e.height,q=1,Ht=null,se=null,Bt=new cn(0,0,ht,Gt),le=new cn(0,0,ht,Gt),$t=!1,Ot=new as,Vt=new wc,ce=!1,fe=!1,te=new Le,re=new Y,kt=new cn,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Me(){return vt===null?q:1}let J=n;function _e(R,st){return e.getContext(R,st)}let ye,ne,zt,wt,Wt,jt,N,w,H,at,ft,Lt,Ft,xt,Et,Dt,V,Rt,W,D,U,X,dt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",j,!1),J===null){let st="webgl2";if(J=_e(st,R),J===null)throw _e(st)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Z()}catch(R){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),De("WebGLRenderer: "+R.message),R}function Z(){ye=new q_(J),ye.init(),U=new RM(J,ye),ne=new U_(J,ye,t,U),zt=new EM(J,ye),ne.reversedDepthBuffer&&f&&zt.buffers.depth.setReversed(!0),z=J.createFramebuffer(),E=J.createFramebuffer(),k=J.createFramebuffer(),wt=new $_(J),Wt=new dM,jt=new CM(J,ye,zt,Wt,ne,U,wt),N=new Y_(A),w=new jx(J),X=new N_(J,w),H=new K_(J,w,wt,X),at=new j_(J,H,w,X,wt),Rt=new J_(J,ne,jt),Et=new O_(Wt),ft=new fM(A,N,ye,ne,X,Et),Lt=new DM(A,Wt),Ft=new mM,xt=new MM(ye),V=new D_(A,N,zt,at,m,l),Dt=new AM(A,at,ne),dt=new NM(J,wt,ne,zt),W=new F_(J,ye,wt),D=new Z_(J,ye,wt),wt.programs=ft.programs,A.capabilities=ne,A.extensions=ye,A.properties=Wt,A.renderLists=Ft,A.shadowMap=Dt,A.state=zt,A.info=wt}y!==ai&&(P=new t2(y,e.width,e.height,a,s,r));let it=new ad(A,J);this.xr=it,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let R=ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(ht,Gt,!1))},this.getSize=function(R){return R.set(ht,Gt)},this.setSize=function(R,st,mt=!0){if(it.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=R,Gt=st,e.width=Math.floor(R*q),e.height=Math.floor(st*q),mt===!0&&(e.style.width=R+"px",e.style.height=st+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,st)},this.getDrawingBufferSize=function(R){return R.set(ht*q,Gt*q).floor()},this.setDrawingBufferSize=function(R,st,mt){ht=R,Gt=st,q=mt,e.width=Math.floor(R*mt),e.height=Math.floor(st*mt),this.setViewport(0,0,R,st)},this.setEffects=function(R){if(y===ai){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let st=0;st<R.length;st++)if(R[st].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(Bt)},this.setViewport=function(R,st,mt,St){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,st,mt,St),zt.viewport(I.copy(Bt).multiplyScalar(Me()).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,st,mt,St){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,st,mt,St),zt.scissor(yt.copy(le).multiplyScalar(Me()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(R){zt.setScissorTest($t=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){se=R},this.getClearColor=function(R){return R.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(R=!0,st=!0,mt=!0){let St=0;if(R){let Tt=!1;if(vt!==null){let oe=vt.texture.format;Tt=g.has(oe)}if(Tt){let oe=vt.texture.type,ge=v.has(oe),ae=V.getClearColor(),he=V.getClearAlpha(),be=ae.r,Ne=ae.g,Ze=ae.b;ge?(b[0]=be,b[1]=Ne,b[2]=Ze,b[3]=he,J.clearBufferuiv(J.COLOR,0,b)):(S[0]=be,S[1]=Ne,S[2]=Ze,S[3]=he,J.clearBufferiv(J.COLOR,0,S))}else St|=J.COLOR_BUFFER_BIT}st&&(St|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(St|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),St!==0&&J.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),V.dispose(),Ft.dispose(),xt.dispose(),jt.dispose(),Wt.dispose(),N.dispose(),at.dispose(),H.dispose(),X.dispose(),dt.dispose(),ft.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ct),it.removeEventListener("sessionend",Mt),ut.stop()};function gt(R){R.preventDefault(),la("WebGLRenderer: Context Lost."),L=!0}function Nt(){la("WebGLRenderer: Context Restored."),L=!1;let R=wt.autoReset,st=Dt.enabled,mt=Dt.autoUpdate,St=Dt.needsUpdate,Tt=Dt.type;Z(),wt.autoReset=R,Dt.enabled=st,Dt.autoUpdate=mt,Dt.needsUpdate=St,Dt.type=Tt}function j(R){De("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Q(R){let st=R.target;st.removeEventListener("dispose",Q),_t(st)}function _t(R){et(R),Wt.remove(R)}function et(R){let st=Wt.get(R).programs;st!==void 0&&(st.forEach(function(mt){ft.releaseProgram(mt)}),R.isShaderMaterial&&ft.releaseShaderCache(R))}this.renderBufferDirect=function(R,st,mt,St,Tt,oe){st===null&&(st=de);let ge=Tt.isMesh&&Tt.matrixWorld.determinantAffine()<0,ae=hn(R,st,mt,St,Tt);zt.setMaterial(St,ge);let he=mt.index,be=1;if(St.wireframe===!0){if(he=H.getWireframeAttribute(mt),he===void 0)return;be=2}let Ne=mt.drawRange,Ze=mt.attributes.position,xe=Ne.start*be,Be=(Ne.start+Ne.count)*be;oe!==null&&(xe=Math.max(xe,oe.start*be),Be=Math.min(Be,(oe.start+oe.count)*be)),he!==null?(xe=Math.max(xe,0),Be=Math.min(Be,he.count)):Ze!=null&&(xe=Math.max(xe,0),Be=Math.min(Be,Ze.count));let En=Be-xe;if(En<0||En===1/0)return;X.setup(Tt,St,ae,mt,he);let pn,Fe=W;if(he!==null&&(pn=w.get(he),Fe=D,Fe.setIndex(pn)),Tt.isMesh)St.wireframe===!0?(zt.setLineWidth(St.wireframeLinewidth*Me()),Fe.setMode(J.LINES)):Fe.setMode(J.TRIANGLES);else if(Tt.isLine){let qn=St.linewidth;qn===void 0&&(qn=1),zt.setLineWidth(qn*Me()),Tt.isLineSegments?Fe.setMode(J.LINES):Tt.isLineLoop?Fe.setMode(J.LINE_LOOP):Fe.setMode(J.LINE_STRIP)}else Tt.isPoints?Fe.setMode(J.POINTS):Tt.isSprite&&Fe.setMode(J.TRIANGLES);if(Tt.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Tt._multiDrawStarts,Tt._multiDrawCounts,Tt._multiDrawCount);else{let qn=Tt._multiDrawStarts,ve=Tt._multiDrawCounts,zn=Tt._multiDrawCount,Ve=he?w.get(he).bytesPerElement:1,Xi=Wt.get(St).currentProgram.getUniforms();for(let Bn=0;Bn<zn;Bn++)Xi.setValue(J,"_gl_DrawID",Bn),Fe.render(qn[Bn]/Ve,ve[Bn])}else if(Tt.isInstancedMesh)Fe.renderInstances(xe,En,Tt.count);else if(mt.isInstancedBufferGeometry){let qn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,ve=Math.min(mt.instanceCount,qn);Fe.renderInstances(xe,En,ve)}else Fe.render(xe,En)};function It(R,st,mt,St){O!==null&&R.isNodeMaterial&&O.setObject(St,R),ce===!0&&Et.setState(R,mt,!1),R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=ti,R.needsUpdate=!0,pe(R,st,St),R.side=Vn,R.needsUpdate=!0,pe(R,st,St),R.side=Xe):pe(R,st,St)}this.compile=function(R,st,mt=null){mt===null&&(mt=R),O!==null&&O.renderStart(R,st,mt),h=xt.get(mt),h.init(st),_.push(h),mt.traverseVisible(function(Tt){Tt.isLight&&Tt.layers.test(st.layers)&&(h.pushLight(Tt),Tt.castShadow&&h.pushShadow(Tt))}),R!==mt&&R.traverseVisible(function(Tt){Tt.isLight&&Tt.layers.test(st.layers)&&(h.pushLight(Tt),Tt.castShadow&&h.pushShadow(Tt))}),h.setupLights(),O!==null&&O.updateLights(h.state.lightsArray),fe=this.localClippingEnabled,ce=Et.init(this.clippingPlanes,fe),ce===!0&&Et.setGlobalState(this.clippingPlanes,st),O!==null&&Dt.render(h.state.shadowsArray,mt,st);let St=new Set;return R.traverse(function(Tt){if(!(Tt.isMesh||Tt.isPoints||Tt.isLine||Tt.isSprite))return;let oe=Tt.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){let ae=oe[ge];It(ae,mt,st,Tt),St.add(ae)}else It(oe,mt,st,Tt),St.add(oe)}),h=_.pop(),O!==null&&O.renderEnd(),St},this.compileAsync=function(R,st,mt=null){let St=this.compile(R,st,mt);return new Promise(Tt=>{function oe(){if(St.forEach(function(ge){let he=Wt.get(ge).currentProgram;(he===void 0||he.isReady())&&St.delete(ge)}),St.size===0){Tt(R);return}setTimeout(oe,10)}ye.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let rt=null;function nt(R){rt&&rt(R)}function Ct(){ut.stop()}function Mt(){ut.start()}let ut=new am;ut.setAnimationLoop(nt),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(R){rt=R,it.setAnimationLoop(R),R===null?ut.stop():ut.start()},it.addEventListener("sessionstart",Ct),it.addEventListener("sessionend",Mt),this.render=function(R,st){if(st!==void 0&&st.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(R,st);let mt=it.enabled===!0&&it.isPresenting===!0,St=P!==null&&(vt===null||mt)&&P.begin(A,vt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(st),st=it.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,st,vt),h=xt.get(R,_.length),h.init(st),h.state.textureUnits=jt.getTextureUnits(),_.push(h),te.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),st.isArrayCamera?Vt.setFromArrayCamera(st):Ot.setFromProjectionMatrix(te,Oi,st.reversedDepth),fe=this.localClippingEnabled,ce=Et.init(this.clippingPlanes,fe),T=Ft.get(R,x.length),T.init(),x.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let ge=A.xr.getDepthSensingMesh();ge!==null&&pt(ge,st,-1/0,A.sortObjects)}pt(R,st,0,A.sortObjects),T.finish(),O!==null&&O.updateLights(h.state.lightsArray),A.sortObjects===!0&&T.sort(Ht,se),qt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,qt&&V.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Et.beginShadows();let Tt=h.state.shadowsArray;if(Dt.render(Tt,R,st),ce===!0&&Et.endShadows(),(St&&P.hasRenderPass())===!1){let ge=T.opaque,ae=T.transmissive;if(h.setupLights(),st.isArrayCamera){let he=st.cameras;if(ae.length>0)for(let be=0,Ne=he.length;be<Ne;be++){let Ze=he[be];Jt(ge,ae,R,Ze)}qt&&V.render(R);for(let be=0,Ne=he.length;be<Ne;be++){let Ze=he[be];Xt(T,R,Ze,Ze.viewport)}}else ae.length>0&&Jt(ge,ae,R,st),qt&&V.render(R),Xt(T,R,st)}vt!==null&&K===0&&(jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt)),St&&P.end(A),R.isScene===!0&&R.onAfterRender(A,R,st),X.resetDefaultState(),tt=-1,F=null,_.pop(),_.length>0?(h=_[_.length-1],jt.setTextureUnits(h.state.textureUnits),ce===!0&&Et.setGlobalState(A.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function pt(R,st,mt,St){if(R.visible===!1)return;if(R.layers.test(st.layers)){if(R.isGroup)mt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(st);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){let ge=st.isArrayCamera?Vt:Ot;if(!R.frustumCulled||R.intersectsFrustum(ge)){St&&kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(te);let ae=at.update(R),he=R.material;he.visible&&T.push(R,ae,he,mt,kt.z,null,st)}}else if(R.isMesh||R.isLine||R.isPoints){let ge=st.isArrayCamera?Vt:Ot;if(!R.frustumCulled||R.intersectsFrustum(ge)){let ae=at.update(R),he=R.material;if(St&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),kt.copy(R.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),kt.copy(ae.boundingSphere.center)),kt.applyMatrix4(R.matrixWorld).applyMatrix4(te)),Array.isArray(he)){let be=ae.groups;for(let Ne=0,Ze=be.length;Ne<Ze;Ne++){let xe=be[Ne],Be=he[xe.materialIndex];Be&&Be.visible&&T.push(R,ae,Be,mt,kt.z,xe,st)}}else he.visible&&T.push(R,ae,he,mt,kt.z,null,st)}}}let oe=R.children;for(let ge=0,ae=oe.length;ge<ae;ge++)pt(oe[ge],st,mt,St)}function Xt(R,st,mt,St){let{opaque:Tt,transmissive:oe,transparent:ge}=R;h.setupLightsView(mt),ce===!0&&Et.setGlobalState(A.clippingPlanes,mt),St&&zt.viewport(I.copy(St)),Tt.length>0&&Zt(Tt,st,mt),oe.length>0&&Zt(oe,st,mt),ge.length>0&&Zt(ge,st,mt),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Jt(R,st,mt,St){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(h.state.transmissionRenderTarget[St.id]===void 0){let xe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");h.state.transmissionRenderTarget[St.id]=new Qn(1,1,{generateMipmaps:!0,type:xe?Di:ai,minFilter:Es,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tn.workingColorSpace})}let oe=h.state.transmissionRenderTarget[St.id],ge=St.viewport||I;oe.setSize(ge.z*A.transmissionResolutionScale,ge.w*A.transmissionResolutionScale);let ae=A.getRenderTarget(),he=A.getActiveCubeFace(),be=A.getActiveMipmapLevel();A.setRenderTarget(oe),A.getClearColor($),lt=A.getClearAlpha(),lt<1&&A.setClearColor(16777215,.5),A.clear(),qt&&V.render(mt);let Ne=A.toneMapping;A.toneMapping=Vi;let Ze=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),h.setupLightsView(St),ce===!0&&Et.setGlobalState(A.clippingPlanes,St),Zt(R,mt,St),jt.updateMultisampleRenderTarget(oe),jt.updateRenderTargetMipmap(oe),ye.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Be=0,En=st.length;Be<En;Be++){let pn=st[Be],{object:Fe,geometry:qn,material:ve,group:zn}=pn;if(ve.side===Xe&&Fe.layers.test(St.layers)){let Ve=ve.side;ve.side=ti,ve.needsUpdate=!0,Yt(Fe,mt,St,qn,ve,zn),ve.side=Ve,ve.needsUpdate=!0,xe=!0}}xe===!0&&(jt.updateMultisampleRenderTarget(oe),jt.updateRenderTargetMipmap(oe))}A.setRenderTarget(ae,he,be),A.setClearColor($,lt),Ze!==void 0&&(St.viewport=Ze),A.toneMapping=Ne}function Zt(R,st,mt){let St=st.isScene===!0?st.overrideMaterial:null;for(let Tt=0,oe=R.length;Tt<oe;Tt++){let ge=R[Tt],{object:ae,geometry:he,group:be}=ge,Ne=ge.material;Ne.allowOverride===!0&&St!==null&&(Ne=St),ae.layers.test(mt.layers)&&Yt(ae,st,mt,he,Ne,be)}}function Yt(R,st,mt,St,Tt,oe){O!==null&&Tt.isNodeMaterial&&O.setObject(R,Tt),R.onBeforeRender(A,st,mt,St,Tt,oe),R.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Tt.onBeforeRender(A,st,mt,St,R,oe),Tt.transparent===!0&&Tt.side===Xe&&Tt.forceSinglePass===!1?(Tt.side=ti,Tt.needsUpdate=!0,A.renderBufferDirect(mt,st,St,Tt,R,oe),Tt.side=Vn,Tt.needsUpdate=!0,A.renderBufferDirect(mt,st,St,Tt,R,oe),Tt.side=Xe):A.renderBufferDirect(mt,st,St,Tt,R,oe),R.onAfterRender(A,st,mt,St,Tt,oe)}function ee(R){let st=0;for(let mt of R)mt.texture!==null&&st++;return st}function pe(R,st,mt){st.isScene!==!0&&(st=de);let St=Wt.get(R),Tt=h.state.lights,oe=h.state.shadowsArray,ge=Tt.state.version,ae=ft.getParameters(R,Tt.state,oe,st,mt,h.state.lightProbeGridArray),he=ft.getProgramCacheKey(ae),be=St.programs;St.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?st.environment:null,St.fog=st.fog;let Ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;St.envMap=N.get(R.envMap||St.environment,Ne),St.envMapRotation=St.environment!==null&&R.envMap===null?st.environmentRotation:R.envMapRotation,be===void 0&&(R.addEventListener("dispose",Q),be=new Map,St.programs=be,St.programVariants=new Map);let Ze=be.get(he);if(Ze!==void 0){if(St.currentProgram===Ze&&St.lightsStateVersion===ge)return on(R,ae),Ze}else ae.uniforms=ft.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,mt,ae),R.onBeforeCompile(ae,A),Ze=ft.acquireProgram(ae,he),be.set(he,Ze),St.uniforms=ae.uniforms;let xe=St.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(xe.clippingPlanes=Et.uniform),on(R,ae),St.needsLights=Rn(R),St.lightsStateVersion=ge,St.needsLights&&(xe.ambientLightColor.value=Tt.state.ambient,xe.lightProbe.value=Tt.state.probe,xe.sunLights.value=Tt.state.sun,xe.sunLightShadows.value=Tt.state.sunShadow,xe.directionalLights.value=Tt.state.directional,xe.directionalLightShadows.value=Tt.state.directionalShadow,xe.spotLights.value=Tt.state.spot,xe.spotLightShadows.value=Tt.state.spotShadow,xe.rectAreaLights.value=Tt.state.rectArea,xe.ltc_1.value=Tt.state.rectAreaLTC1,xe.ltc_2.value=Tt.state.rectAreaLTC2,xe.pointLights.value=Tt.state.point,xe.pointLightShadows.value=Tt.state.pointShadow,xe.hemisphereLights.value=Tt.state.hemi,xe.sunShadowMatrix.value=Tt.state.sunShadowMatrix,xe.sunShadowCascade.value=Tt.state.sunShadowCascade,xe.directionalShadowMatrix.value=Tt.state.directionalShadowMatrix,xe.spotLightMatrix.value=Tt.state.spotLightMatrix,xe.spotLightMap.value=Tt.state.spotLightMap,xe.pointShadowMatrix.value=Tt.state.pointShadowMatrix),St.numLightProbeGrids=ee(h.state.lightProbeGridArray),St.currentProgram=Ze,St.uniformsList=null,Ze}function Te(R,st,mt,St,Tt){let oe=Wt.get(R),ge=oe.currentProgram.id+","+St+","+Tt,ae=oe.programVariants.get(ge);return ae===void 0?(ae=pe(R,st,mt),oe.programVariants.set(ge,ae)):(oe.currentProgram=ae,oe.uniformsList=null,oe.outputColorSpace=St,oe.toneMapping=Tt),ae}function Ae(R){if(R.uniformsList===null){let st=R.currentProgram.getUniforms();R.uniformsList=Mo.seqWithValue(st.seq,R.uniforms)}return R.uniformsList}function on(R,st){let mt=Wt.get(R);mt.outputColorSpace=st.outputColorSpace,mt.batching=st.batching,mt.batchingColor=st.batchingColor,mt.instancing=st.instancing,mt.instancingColor=st.instancingColor,mt.instancingMorph=st.instancingMorph,mt.skinning=st.skinning,mt.morphTargets=st.morphTargets,mt.morphNormals=st.morphNormals,mt.morphColors=st.morphColors,mt.morphTargetsCount=st.morphTargetsCount,mt.numClippingPlanes=st.numClippingPlanes,mt.numIntersection=st.numClipIntersection,mt.vertexAlphas=st.vertexAlphas,mt.vertexTangents=st.vertexTangents,mt.toneMapping=st.toneMapping}function hn(R,st,mt,St,Tt){st.isScene!==!0&&(st=de),jt.resetTextureUnits();let oe=st.fog,ge=St.isMeshStandardMaterial||St.isMeshLambertMaterial||St.isMeshPhongMaterial?st.environment:null,ae=vt===null?A.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:tn.workingColorSpace,he=St.isMeshStandardMaterial||St.isMeshLambertMaterial&&!St.envMap||St.isMeshPhongMaterial&&!St.envMap,be=N.get(St.envMap||ge,he),Ne=St.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Ze=!!mt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),xe=!!mt.morphAttributes.position,Be=!!mt.morphAttributes.normal,En=!!mt.morphAttributes.color,pn=Vi;St.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(pn=A.toneMapping);let Fe=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,qn=Fe!==void 0?Fe.length:0,ve=Wt.get(St),zn=h.state.lights;if(ce===!0&&(fe===!0||R!==F)){let xn=R===F&&St.id===tt;Et.setState(St,R,xn)}let Ve=!1,Xi=!1;St.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==zn.state.version||Tt.isBatchedMesh&&ve.batching===!1||!Tt.isBatchedMesh&&ve.batching===!0||Tt.isBatchedMesh&&ve.batchingColor===!0&&Tt._colorsTexture===null||Tt.isBatchedMesh&&ve.batchingColor===!1&&Tt._colorsTexture!==null||Tt.isInstancedMesh&&ve.instancing===!1||!Tt.isInstancedMesh&&ve.instancing===!0||Tt.isSkinnedMesh&&ve.skinning===!1||!Tt.isSkinnedMesh&&ve.skinning===!0||Tt.isInstancedMesh&&ve.instancingColor===!0&&Tt.instanceColor===null||Tt.isInstancedMesh&&ve.instancingColor===!1&&Tt.instanceColor!==null||Tt.isInstancedMesh&&ve.instancingMorph===!0&&Tt.morphTexture===null||Tt.isInstancedMesh&&ve.instancingMorph===!1&&Tt.morphTexture!==null||ve.envMap!==be||St.fog===!0&&ve.fog!==oe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Et.numPlanes||ve.numIntersection!==Et.numIntersection)||ve.vertexAlphas!==Ne||ve.vertexTangents!==Ze||ve.morphTargets!==xe||ve.morphNormals!==Be||ve.morphColors!==En||ve.morphTargetsCount!==qn||ve.numLightProbeGrids!==ee(h.state.lightProbeGridArray)?Ve=!0:(ve.outputColorSpace!==ae||ve.toneMapping!==pn)&&(Xi=!0):(Ve=!0,ve.__version=St.version);let Bn=ve.currentProgram;(Ve===!0||Xi===!0)&&(Bn=Xi===!0?Te(St,st,Tt,ae,pn):pe(St,st,Tt),O&&St.isNodeMaterial&&O.onUpdateProgram(St,Bn,ve));let Ls=!1,Nn=!1,is=!1,je=Bn.getUniforms(),Mn=ve.uniforms;if(zt.useProgram(Bn.program)&&(Ls=!0,Nn=!0,is=!0),St.id!==tt&&(tt=St.id,Nn=!0),Ls||F!==R){zt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),je.setValue(J,"projectionMatrix",R.projectionMatrix),je.setValue(J,"viewMatrix",R.matrixWorldInverse);let wn=je.map.cameraPosition;wn!==void 0&&wn.setValue(J,re.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&je.setValue(J,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&je.setValue(J,"isOrthographic",R.isOrthographicCamera===!0),F!==R&&(F=R,Nn=!0,is=!0)}if(ve.needsLights&&(zn.state.sunShadowMap.length>0&&je.setValue(J,"sunShadowMap",zn.state.sunShadowMap,jt),zn.state.directionalShadowMap.length>0&&je.setValue(J,"directionalShadowMap",zn.state.directionalShadowMap,jt),zn.state.spotShadowMap.length>0&&je.setValue(J,"spotShadowMap",zn.state.spotShadowMap,jt),zn.state.pointShadowMap.length>0&&je.setValue(J,"pointShadowMap",zn.state.pointShadowMap,jt)),Tt.isSkinnedMesh){je.setOptional(J,Tt,"bindMatrix"),je.setOptional(J,Tt,"bindMatrixInverse");let xn=Tt.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),je.setValue(J,"boneTexture",xn.boneTexture,jt))}Tt.isBatchedMesh&&(je.setOptional(J,Tt,"batchingTexture"),je.setValue(J,"batchingTexture",Tt._matricesTexture,jt),je.setOptional(J,Tt,"batchingIdTexture"),je.setValue(J,"batchingIdTexture",Tt._indirectTexture,jt),je.setOptional(J,Tt,"batchingColorTexture"),Tt._colorsTexture!==null&&je.setValue(J,"batchingColorTexture",Tt._colorsTexture,jt));let pi=mt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&Rt.update(Tt,mt,Bn),(Nn||ve.receiveShadow!==Tt.receiveShadow)&&(ve.receiveShadow=Tt.receiveShadow,je.setValue(J,"receiveShadow",Tt.receiveShadow)),(St.isMeshStandardMaterial||St.isMeshLambertMaterial||St.isMeshPhongMaterial)&&St.envMap===null&&st.environment!==null&&(Mn.envMapIntensity.value=st.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=UM()),Nn){if(je.setValue(J,"toneMappingExposure",A.toneMappingExposure),ve.needsLights&&Ke(Mn,is),oe&&St.fog===!0&&Lt.refreshFogUniforms(Mn,oe),Lt.refreshMaterialUniforms(Mn,St,q,Gt,h.state.transmissionRenderTarget[R.id]),ve.needsLights&&ve.numLightProbeGrids>0){let xn=M,wn=0;for(let bi of h.state.lightProbeGridArray)bi.texture!==null&&(xn.textures[wn]=bi.texture,xn.min[wn]=bi.boundingBox.min,xn.max[wn]=bi.boundingBox.max,xn.resolution[wn]=bi.resolution,wn++);for(let bi in xn)xn[bi].length=wn;Mn.probesSH.value=xn.textures,Mn.probesMin.value=xn.min,Mn.probesMax.value=xn.max,Mn.probesResolution.value=xn.resolution}Mo.upload(J,Ae(ve),Mn,jt)}if(St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Mo.upload(J,Ae(ve),Mn,jt),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&je.setValue(J,"center",Tt.center),je.setValue(J,"modelViewMatrix",Tt.modelViewMatrix),je.setValue(J,"normalMatrix",Tt.normalMatrix),je.setValue(J,"modelMatrix",Tt.matrixWorld),St.uniformsGroups!==void 0){let xn=St.uniformsGroups;for(let wn=0,bi=xn.length;wn<bi;wn++){let Ds=xn[wn];dt.update(Ds,Bn),dt.bind(Ds,Bn)}}return Bn}function Ke(R,st){R.ambientLightColor.needsUpdate=st,R.lightProbe.needsUpdate=st,R.sunLights.needsUpdate=st,R.sunLightShadows.needsUpdate=st,R.directionalLights.needsUpdate=st,R.directionalLightShadows.needsUpdate=st,R.pointLights.needsUpdate=st,R.pointLightShadows.needsUpdate=st,R.spotLights.needsUpdate=st,R.spotLightShadows.needsUpdate=st,R.rectAreaLights.needsUpdate=st,R.hemisphereLights.needsUpdate=st}function Rn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(R,st,mt){let St=Wt.get(R);St.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,St.__autoAllocateDepthBuffer===!1&&(St.__useRenderToTexture=!1),Wt.get(R.texture).__webglTexture=st,Wt.get(R.depthTexture).__webglTexture=St.__autoAllocateDepthBuffer?void 0:mt,St.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,st){let mt=Wt.get(R);mt.__webglFramebuffer=st,mt.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(R,st=0,mt=0){vt=R,G=st,K=mt;let St=null,Tt=!1,oe=!1;if(R){let ae=Wt.get(R);if(ae.__useDefaultFramebuffer!==void 0){zt.bindFramebuffer(J.FRAMEBUFFER,ae.__webglFramebuffer),I.copy(R.viewport),yt.copy(R.scissor),bt=R.scissorTest,zt.viewport(I),zt.scissor(yt),zt.setScissorTest(bt),tt=-1;return}else if(ae.__webglFramebuffer===void 0)jt.setupRenderTarget(R);else if(ae.__hasExternalTextures)jt.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ne=R.depthTexture;if(ae.__boundDepthTexture!==Ne){if(Ne!==null&&Wt.has(Ne)&&(R.width!==Ne.image.width||R.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(R)}}let he=R.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(oe=!0);let be=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(be[st])?St=be[st][mt]:St=be[st],Tt=!0):R.samples>0&&jt.useMultisampledRTT(R)===!1?St=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(be)?St=be[mt]:St=be,I.copy(R.viewport),yt.copy(R.scissor),bt=R.scissorTest}else I.copy(Bt).multiplyScalar(q).floor(),yt.copy(le).multiplyScalar(q).floor(),bt=$t;if(mt!==0&&(St=z),zt.bindFramebuffer(J.FRAMEBUFFER,St)&&zt.drawBuffers(R,St),zt.viewport(I),zt.scissor(yt),zt.setScissorTest(bt),Tt){let ae=Wt.get(R.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+st,ae.__webglTexture,mt)}else if(oe){let ae=st;for(let he=0;he<R.textures.length;he++){let be=Wt.get(R.textures[he]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+he,be.__webglTexture,mt,ae)}}else if(R!==null&&mt!==0){let ae=Wt.get(R.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ae.__webglTexture,mt)}tt=-1};function Jn(R){let st=Wt.get(R);return(st.__readFormat!==R.format||st.__readType!==R.type)&&(st.__readFormat=R.format,st.__readType=R.type,st.__formatReadable=ne.textureFormatReadable(R.format),st.__typeReadable=ne.textureTypeReadable(R.type)),st}this.readRenderTargetPixels=function(R,st,mt,St,Tt,oe,ge,ae=0){if(!(R&&R.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(he=he[ge],Array.isArray(he)&&(he=he[0])),he){zt.bindFramebuffer(J.FRAMEBUFFER,he);try{let be=R.textures[ae],Ne=be.format,Ze=be.type;R.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ae);let xe=Jn(be);if(xe.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=R.width-St&&mt>=0&&mt<=R.height-Tt&&J.readPixels(st,mt,St,Tt,U.convert(Ne),U.convert(Ze),oe)}finally{let be=vt!==null?Wt.get(vt).__webglFramebuffer:null;zt.bindFramebuffer(J.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(R,st,mt,St,Tt,oe,ge,ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(he=he[ge],Array.isArray(he)&&(he=he[0])),he)if(st>=0&&st<=R.width-St&&mt>=0&&mt<=R.height-Tt){zt.bindFramebuffer(J.FRAMEBUFFER,he);let be=R.textures[ae],Ne=be.format,Ze=be.type;R.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ae);let xe=Jn(be);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Be),J.bufferData(J.PIXEL_PACK_BUFFER,oe.byteLength,J.STREAM_READ),J.readPixels(st,mt,St,Tt,U.convert(Ne),U.convert(Ze),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let En=vt!==null?Wt.get(vt).__webglFramebuffer:null;zt.bindFramebuffer(J.FRAMEBUFFER,En);let pn=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await R0(J,pn,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Be),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,oe),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Be),J.deleteSync(pn),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,st=null,mt=0){let St=Math.pow(2,-mt),Tt=Math.floor(R.image.width*St),oe=Math.floor(R.image.height*St),ge=st!==null?st.x:0,ae=st!==null?st.y:0;jt.setTexture2D(R,0),J.copyTexSubImage2D(J.TEXTURE_2D,mt,0,0,ge,ae,Tt,oe),zt.unbindTexture()},this.copyTextureToTexture=function(R,st,mt=null,St=null,Tt=0,oe=0){let ge,ae,he,be,Ne,Ze,xe,Be,En,pn=R.isCompressedTexture?R.mipmaps[oe]:R.image;if(mt!==null)ge=mt.max.x-mt.min.x,ae=mt.max.y-mt.min.y,he=mt.isBox3?mt.max.z-mt.min.z:1,be=mt.min.x,Ne=mt.min.y,Ze=mt.isBox3?mt.min.z:0;else{let je=Math.pow(2,-Tt);ge=Math.floor(pn.width*je),ae=Math.floor(pn.height*je),R.isDataArrayTexture?he=pn.depth:R.isData3DTexture?he=Math.floor(pn.depth*je):he=1,be=0,Ne=0,Ze=0}St!==null?(xe=St.x,Be=St.y,En=St.z):(xe=0,Be=0,En=0);let Fe=U.convert(st.format),qn=U.convert(st.type),ve;st.isData3DTexture?(jt.setTexture3D(st,0),ve=J.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(jt.setTexture2DArray(st,0),ve=J.TEXTURE_2D_ARRAY):(jt.setTexture2D(st,0),ve=J.TEXTURE_2D),zt.activeTexture(J.TEXTURE0),zt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,st.flipY),zt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),zt.pixelStorei(J.UNPACK_ALIGNMENT,st.unpackAlignment);let zn=zt.getParameter(J.UNPACK_ROW_LENGTH),Ve=zt.getParameter(J.UNPACK_IMAGE_HEIGHT),Xi=zt.getParameter(J.UNPACK_SKIP_PIXELS),Bn=zt.getParameter(J.UNPACK_SKIP_ROWS),Ls=zt.getParameter(J.UNPACK_SKIP_IMAGES);zt.pixelStorei(J.UNPACK_ROW_LENGTH,pn.width),zt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,pn.height),zt.pixelStorei(J.UNPACK_SKIP_PIXELS,be),zt.pixelStorei(J.UNPACK_SKIP_ROWS,Ne),zt.pixelStorei(J.UNPACK_SKIP_IMAGES,Ze);let Nn=R.isDataArrayTexture||R.isData3DTexture,is=st.isDataArrayTexture||st.isData3DTexture;if(R.isDepthTexture){let je=Wt.get(R),Mn=Wt.get(st),pi=Wt.get(je.__renderTarget),xn=Wt.get(Mn.__renderTarget);zt.bindFramebuffer(J.READ_FRAMEBUFFER,pi.__webglFramebuffer),zt.bindFramebuffer(J.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let wn=0;wn<he;wn++)Nn&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,Tt,Ze+wn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Wt.get(st).__webglTexture,oe,En+wn)),J.blitFramebuffer(be,Ne,be+ge,Ne+ae,xe,Be,xe+ge,Be+ae,J.DEPTH_BUFFER_BIT,J.NEAREST);zt.bindFramebuffer(J.READ_FRAMEBUFFER,null),zt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(Tt!==0||R.isRenderTargetTexture||Wt.has(R)){let je=Wt.get(R),Mn=Wt.get(st);zt.bindFramebuffer(J.READ_FRAMEBUFFER,E),zt.bindFramebuffer(J.DRAW_FRAMEBUFFER,k);for(let pi=0;pi<he;pi++)Nn?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,je.__webglTexture,Tt,Ze+pi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,je.__webglTexture,Tt),is?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Mn.__webglTexture,oe,En+pi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Mn.__webglTexture,oe),Tt!==0?J.blitFramebuffer(be,Ne,be+ge,Ne+ae,xe,Be,xe+ge,Be+ae,J.COLOR_BUFFER_BIT,J.NEAREST):is?J.copyTexSubImage3D(ve,oe,xe,Be,En+pi,be,Ne,ge,ae):J.copyTexSubImage2D(ve,oe,xe,Be,be,Ne,ge,ae);zt.bindFramebuffer(J.READ_FRAMEBUFFER,null),zt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else is?R.isDataTexture||R.isData3DTexture?J.texSubImage3D(ve,oe,xe,Be,En,ge,ae,he,Fe,qn,pn.data):st.isCompressedArrayTexture?J.compressedTexSubImage3D(ve,oe,xe,Be,En,ge,ae,he,Fe,pn.data):J.texSubImage3D(ve,oe,xe,Be,En,ge,ae,he,Fe,qn,pn):R.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,oe,xe,Be,ge,ae,Fe,qn,pn.data):R.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,oe,xe,Be,pn.width,pn.height,Fe,pn.data):J.texSubImage2D(J.TEXTURE_2D,oe,xe,Be,ge,ae,Fe,qn,pn);zt.pixelStorei(J.UNPACK_ROW_LENGTH,zn),zt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ve),zt.pixelStorei(J.UNPACK_SKIP_PIXELS,Xi),zt.pixelStorei(J.UNPACK_SKIP_ROWS,Bn),zt.pixelStorei(J.UNPACK_SKIP_IMAGES,Ls),oe===0&&st.generateMipmaps===!0&&st.mipmapsAutoUpdate===!0&&J.generateMipmap(ve),zt.unbindTexture()},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?jt.setTextureCube(R,0):R.isData3DTexture?jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?jt.setTexture2DArray(R,0):jt.setTexture2D(R,0),zt.unbindTexture()},this.resetState=function(){G=0,K=0,vt=null,zt.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=tn._getDrawingBufferColorSpace(t),e.unpackColorSpace=tn._getUnpackColorSpace()}};var xm={type:"change"},cd={type:"start"},_m={type:"end"},Hu=new qs,ym=new Ei,OM=Math.cos(70*An.DEG2RAD),Yn=new Y,yi=2*Math.PI,un={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ld=1e-6,Vu=class extends La{constructor(t,e=null){super(t,e),this.state=un.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Sn,this._lastTargetPosition=new Y,this._quat=new Sn().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mo,this._sphericalDelta=new mo,this._scale=1,this._panOffset=new Y,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new Y,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BM.bind(this),this._onPointerDown=zM.bind(this),this._onPointerUp=kM.bind(this),this._onContextMenu=qM.bind(this),this._onMouseWheel=VM.bind(this),this._onKeyDown=WM.bind(this),this._onTouchStart=XM.bind(this),this._onTouchMove=YM.bind(this),this._onMouseDown=GM.bind(this),this._onMouseMove=HM.bind(this),this._interceptControlDown=KM.bind(this),this._interceptControlUp=ZM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=un.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xm),this.update(),this.state=un.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Yn.copy(e).sub(this.target),Yn.applyQuaternion(this._quat),this._spherical.setFromVector3(Yn),this.autoRotate&&this.state===un.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=yi:n>Math.PI&&(n-=yi),s<-Math.PI?s+=yi:s>Math.PI&&(s-=yi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Yn.setFromSpherical(this._spherical),Yn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Yn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Y(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hu.origin.copy(this.object.position),Hu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hu.direction))<OM?this.object.lookAt(this.target):(ym.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hu.intersectPlane(ym,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ld||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ld||this._lastTargetPosition.distanceToSquared(this.target)>ld?(this.dispatchEvent(xm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yi/60*this.autoRotateSpeed*t:yi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Yn.setFromMatrixColumn(e,0),Yn.multiplyScalar(-t),this._panOffset.add(Yn)}_panUp(t,e){this.screenSpacePanning===!0?Yn.setFromMatrixColumn(e,1):(Yn.setFromMatrixColumn(e,0),Yn.crossVectors(this.object.up,Yn)),Yn.multiplyScalar(t),this._panOffset.add(Yn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Yn.copy(s).sub(this.target);let r=Yn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/e.clientHeight),this._rotateUp(yi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/e.clientHeight),this._rotateUp(yi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ie,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function zM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function BM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function kM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_m),this.state=un.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function GM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=un.DOLLY;break;case Js.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=un.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=un.ROTATE}break;case Js.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=un.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=un.PAN}break;default:this.state=un.NONE}this.state!==un.NONE&&this.dispatchEvent(cd)}function HM(i){switch(this.state){case un.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case un.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case un.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function VM(i){this.enabled===!1||this.enableZoom===!1||this.state!==un.NONE||(i.preventDefault(),this.dispatchEvent(cd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_m))}function WM(i){this.enabled!==!1&&this._handleKeyDown(i)}function XM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1){this.state=un.NONE;break}this._handleTouchStartRotate(i),this.state=un.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1){this.state=un.NONE;break}this._handleTouchStartPan(i),this.state=un.TOUCH_PAN;break;default:this.state=un.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=un.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=un.TOUCH_DOLLY_ROTATE;break;default:this.state=un.NONE}break;default:this.state=un.NONE}this.state!==un.NONE&&this.dispatchEvent(cd)}function YM(i){switch(this._trackPointer(i),this.state){case un.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case un.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case un.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case un.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=un.NONE}}function qM(i){this.enabled!==!1&&i.preventDefault()}function KM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ZM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rg=fp(bm(),1);var ei=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var _i={transparent:!0,depthWrite:!1,blending:Yc,blendEquation:ls,blendSrc:Fa,blendDst:Na,blendEquationAlpha:ls,blendSrcAlpha:qc,blendDstAlpha:Na},Ka=`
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
`;function Sm(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Kt("#02b4f5")},uC2:{value:new Kt("#f8fafc")},uC3:{value:new Kt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Kt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new Kt("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uReduce:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function wm(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function Tm(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function $M(){let i=new mn;return i.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new He([0,0,2,0,0,2],2)),i}var Za=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,JM=`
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
`,jM=`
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
`,QM=`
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
`,tb=`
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
`,eb=`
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
`;function Am(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let E=e.getExtension("WEBGL_debug_renderer_info"),k=String(E?e.getParameter(E.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(k)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),o=!s&&r,a=r?Di:ai,l=0;if(o&&!t&&typeof e.getInternalformatParameter=="function"&&e.RGBA16F)try{let E=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);E&&E.length&&E[0]>=2&&(l=2)}catch{}let c=new ie,u=new br(-1,1,1,-1,0,1),p=new vr,f=$M(),d=new Ce({uniforms:{tSrc:{value:null},uTexel:{value:new ie},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:Za,fragmentShader:JM,depthTest:!1,depthWrite:!1}),m=new Ce({uniforms:{tSrc:{value:null},uTexel:{value:new ie}},vertexShader:Za,fragmentShader:jM,depthTest:!1,depthWrite:!1}),y=new Ce({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new ie},uWeight:{value:.85}},vertexShader:Za,fragmentShader:QM,depthTest:!1,depthWrite:!1}),g=new Ce({uniforms:{tSrc:{value:null},uTexel:{value:new ie},uPass:{value:0}},vertexShader:Za,fragmentShader:tb,depthTest:!1,depthWrite:!1}),v=new Ce({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1}},vertexShader:Za,fragmentShader:eb,depthTest:!1,depthWrite:!1}),b=new Qt(f,v);b.frustumCulled=!1,p.add(b);let S=null,M=[],T=[],h=null,x=null,_=0,P=0;function A(E,k,G={}){return new Qn(Math.max(1,E),Math.max(1,k),{type:a,minFilter:Dn,magFilter:Dn,wrapS:Ci,wrapT:Ci,depthBuffer:!!G.depth,stencilBuffer:!1,samples:G.samples||0})}function L(E,k){if(!o||(E=Math.max(2,Math.floor(E)),k=Math.max(2,Math.floor(k)),E===_&&k===P&&S))return;O(),_=E,P=k,S=A(E,k,{depth:!0,samples:l}),M=[],T=[];let G=Math.max(2,E>>1),K=Math.max(2,k>>1);for(let F=0;F<4;F++)M.push(A(G,K)),F<3&&T.push(A(G,K)),G=Math.max(2,G>>1),K=Math.max(2,K>>1);let vt=Math.max(2,E>>2),tt=Math.max(2,k>>2);h=A(vt,tt),x=A(vt,tt)}function O(){S&&(S.dispose(),S=null),M.forEach(E=>E.dispose()),M=[],T.forEach(E=>E.dispose()),T=[],h&&(h.dispose(),h=null),x&&(x.dispose(),x=null)}function z(E,k,{tier:G=2,showK:K=1,energy:vt=.5,thermal:tt=0,strobe:F=0}={}){if(!o||G<=0||K<.04)return i.render(E,k),!1;let I=i.getDrawingBufferSize(c);if(L(I.x,I.y),!S)return i.render(E,k),!1;let yt=i.toneMapping,bt=i.autoClear;try{i.toneMapping=Vi,i.autoClear=!0,i.setRenderTarget(S),i.render(E,k),b.material=d,d.uniforms.tSrc.value=S.texture,d.uniforms.uTexel.value.set(1/_,1/P),d.uniforms.uThreshold.value=.88-.08*Math.min(1,tt+F*.5),i.setRenderTarget(M[0]),i.render(p,u);let $=G>=2?4:3;b.material=m;for(let q=1;q<$;q++){let Ht=M[q-1];m.uniforms.tSrc.value=Ht.texture,m.uniforms.uTexel.value.set(1/Ht.width,1/Ht.height),i.setRenderTarget(M[q]),i.render(p,u)}b.material=y;let lt=M[$-1];for(let q=$-2;q>=0;q--)y.uniforms.tSrc.value=lt.texture,y.uniforms.tPrev.value=M[q].texture,y.uniforms.uTexel.value.set(1/lt.width,1/lt.height),y.uniforms.uWeight.value=q===0?.92:.82,i.setRenderTarget(T[q]),i.render(p,u),lt=T[q];let ht=T[0].texture,Gt=0;G>=2&&(b.material=g,g.uniforms.tSrc.value=M[1].texture,g.uniforms.uTexel.value.set(1/M[1].width,1/M[1].height),g.uniforms.uPass.value=0,i.setRenderTarget(h),i.render(p,u),g.uniforms.tSrc.value=h.texture,g.uniforms.uTexel.value.set(1/h.width,1/h.height),g.uniforms.uPass.value=1,i.setRenderTarget(x),i.render(p,u),ht=x.texture,Gt=(.14+vt*.09+tt*.14+F*.16)*K),b.material=v,v.uniforms.tScene.value=S.texture,v.uniforms.tBloom.value=T[0].texture,v.uniforms.tStreak.value=ht,v.uniforms.uBloomStrength.value=(.26+vt*.12+tt*.1+F*.1)*K,v.uniforms.uStreakStrength.value=Gt,v.uniforms.uShow.value=K,i.setRenderTarget(null),i.render(p,u)}finally{i.setRenderTarget(null),i.toneMapping=yt,i.autoClear=bt}return!0}return{supported:o,render:z,resize(E,k){_&&(E!==_||k!==P)&&L(E,k)},dispose(){O(),f.dispose(),d.dispose(),m.dispose(),y.dispose(),g.dispose(),v.dispose()}}}function Em(i){return new Ce({uniforms:{...i,uMono:{value:0},uBarMode:{value:0},uBarAccent:{value:new Kt("#eef6ff")},uBarHalfW:{value:18}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function Cm(i,t,e){return new Ce({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:Tn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var tr=fp(Pm(),1),Im={flow:0,crowd:1,chart:2,lyric:3,vj:4},nb=["flow","crowd","chart","lyric","vj"],Lm={cut:0,glitch:1,flash:2,wipe:3,fade:4},ib=[0,280,420,480,700],sb={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},Yu=16,Ar='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',rb=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,$a=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function Nm({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new xr(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new cn(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:Yu},()=>new cn(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},u=Dm(.6,!0,l),p=Dm(5,!1,l),f=lb(Q=>{c.uPopTex.value=Q}),d=cb(Q=>{c.uYouTex.value=Q}),m=!1,y=!1;function g(){m||(m=!0,c.uIcons.value=ub())}function v(Q,_t,et){let It=et.w/et.h,rt=It<1?u:p,nt=new Ce({uniforms:{...e,...c,uLyTex:rt.u.tex,uLyG:rt.u.g,uLyN:rt.u.n,uLyS:rt.u.s,uLyT:rt.u.t,uFrame:{value:new cn(0,0,1,1)},uGAsp:{value:It},uAsp:{value:It},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:_t==="side"||_t==="wall"?1:0},uDots:{value:_t==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:fb,fragmentShader:db});Q.material=nt,Q.layers.set(2);let Ct={mesh:Q,mat:nt,role:_t,typo:rt,side:et.side||(et.x>.5?"R":"L"),w:et.w,h:et.h,x:et.x,y:et.y,group:et.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(Ct),nt}function b(){let Q=new Map;for(let et of a)et.group&&(Q.has(et.group)||Q.set(et.group,[]),Q.get(et.group).push(et));for(let et of Q.values()){let It=Math.min(...et.map(Mt=>Mt.x-Mt.w/2)),rt=Math.max(...et.map(Mt=>Mt.x+Mt.w/2)),nt=Math.min(...et.map(Mt=>Mt.y-Mt.h/2)),Ct=Math.max(...et.map(Mt=>Mt.y+Mt.h/2));for(let Mt of et)Mt.mat.uniforms.uFrame.value.set((Mt.x-Mt.w/2-It)/(rt-It),(Mt.y-Mt.h/2-nt)/(Ct-nt),Mt.w/(rt-It),Mt.h/(Ct-nt)),Mt.mat.uniforms.uGAsp.value=(rt-It)/(Ct-nt)}for(let et of a)et.mat.uniforms.uMirror.value=!et.group&&et.x>.5?1:0,et.delay=et.role==="side"?0:Math.min(260,Math.abs(et.x)*5);let _t=a.find(et=>et.role==="side");c.uCrowdAsp.value=lt.aspect=_t?_t.w/_t.h:.6,lt.updateProjectionMatrix()}let S=null,M=[],T=null,h={},x="",_="";function P(Q){if(!Q||!Q.lines){S=null,M=[],T=null,at=null;return}T={lines:Q.lines,beat:Q.beat||null,climax:Q.climax!=null?+Q.climax:null,ballad:!!Q.ballad},S=tr.default.plan(T,{dur:Q.dur}),M=tr.default.notes(T,S.dur);let _t=T.beat?60/T.beat[0]:0;c.uSpan.value=_t?Math.min(3.2,Math.max(1.6,4*_t)):2.5,at=null}function A(Q){Q=Q||{},Q.cues&&(h=Q.cues),Q.youTitle!=null&&(x=Q.youTitle,y=!0),Q.you!=null&&(_=Q.you,y=!0),c.uYouAsp.value=d.asp,vt=""}let L="",O=0,z=4,E="",k=null,G=!1,K=!1,vt="",tt=!1,F="",I=-1e9;function yt(){if(!k||!G&&!K)return;let Q=!1,_t=!1;for(let et=0;et<a.length;et++){let It=a[et];(It.cur.m==="lyric"||It.trDur&&It.from.m==="lyric")&&(It.typo===u?Q=!0:_t=!0)}G&&Q&&(u.draw(k.text,k.sub,k.style),G=!1),K&&_t&&(p.draw(k.text,k.sub,k.style),K=!1)}function bt(Q){if(Q&&Q.line){let _t=(Q.idx!=null?Q.idx:"")+"|"+Q.line+"|"+(Q.sub||"");if(_t!==L){L=_t,E=Q.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let et=T&&Q.idx!=null&&T.lines[Q.idx];O=et?et.t:0,z=et?Math.max(.8,tr.default.lineEnd(T,Q.idx,S?S.dur:1e9)-et.t):4;let It=T&&(T.ballad||tr.default.kindOf(et)==="listen"),rt=n||It?3:Math.floor($a((Q.idx||0)*13+5)*3);k={text:E,sub:Q.sub||"",style:rt},G=!0,K=!0,yt()}}tt=!!(Q&&Q.pop),tt&&$(Q.pop,Q.popLabel||"",1)}function $(Q,_t,et){let It=Q+"|"+_t+"|"+et;It!==vt&&(vt=It,F=Q,f.draw(Q,_t),c.uPopDim.value=et,et>=1&&(I=performance.now()))}let lt=new Hn(60,.6,.5,900);lt.layers.set(0),lt.layers.enable(3);let ht=null,Gt=0,q=0,Ht=0,se=-1e9,Bt=0,le=0,$t=16.7,Ot="",Vt=0,ce=8,fe=0,te=!1,re=!1,kt=new Y,de=new Y,qt=new Y,Me=new Y,J=new Y,_e=o&&o.cage?new Y(o.cage.x,o.cage.y,o.cage.z):new Y(0,5,(o?o.front:-20)-8),ye=null,ne=null;function zt(){return ne||(ne=new Gi(new Ri({map:hb(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:Tn})),ne.layers.set(3),ne.visible=!!ye,ne.scale.set(2.2,2.2,1),ye&&ne.position.copy(Me),t.add(ne),ne)}function wt(Q){ye=Q||null,Q&&Me.set(Q.x,Q.y+1.25,Q.z),ne&&(ne.visible=!!Q,Q&&ne.position.copy(Me))}let Wt=r.length?Array.from({length:6},(Q,_t)=>r[Math.floor($a(_t*97+11)*r.length)]):[];function jt(Q,_t,et){let It=o,rt=(It.front+It.back)/2,nt=It.back-It.front,Ct=It.width,Mt=pt=>rb(Math.min(1,Math.max(0,pt))),ut=60;if(Q==="cageLow"){let pt=fe>.5?1:-1,Xt=Mt(_t/Math.max(3.5,et));kt.set(_e.x+pt*(3.2-Xt*1.4),_e.y+(o.drum?.5:-.6)+Xt*.4,_e.z+6.5-Xt*1.2),de.set(_e.x,_e.y+1.15,_e.z),ut=38-6*Xt}else if(Q==="cageOrbit"){let pt=fe>.5?1:-1,Xt=pt*(.42+_t*.09),Jt=7.4;kt.set(_e.x+Math.sin(Xt)*Jt,_e.y+1.2+Math.sin(_t*.25)*.3,_e.z+Math.cos(Xt)*Jt),de.set(_e.x,_e.y+1.12,_e.z),ut=36}else if(Q==="bandLow"){let pt=fe>.5?1:-1,Xt=Mt(_t/Math.max(4,et));kt.set(pt*(8.5-Xt*5),It.top+1.35,It.front-.6),de.set(-pt*3.5,It.top+1.9,_e.z+2.5),ut=44}else if(Q==="crane"){let pt=Mt(_t/3.5);kt.set(Math.sin(_t*.12)*4,It.top+3+(It.truss+6-It.top-3)*pt,It.front-1-4*pt),de.set(0,0,It.front+nt*(.35+.15*pt)),ut=72-8*pt}else if(Q==="low"){let pt=fe>.5?1:-1;kt.set(pt*(5+_t*.4),1.25,It.front+1.2),de.set(-pt*(2+_t*.6),2.4,It.front+Math.min(28,nt*.4)),ut=74}else if(Q==="push"&&Wt.length){let pt=Wt[Math.floor(fe*Wt.length)],Xt=Mt(_t/Math.max(4,et));kt.set(pt.x*.15,It.top+2.6+Xt*.5,It.front+.5+3*Xt),de.set(pt.x,pt.y+1.2,pt.z),ut=46-18*Xt}else{let pt=Math.sin(fe*6.28+_t*.16);kt.set(0,It.top+2.4,It.front+.6),de.set(pt*Ct*.32,2.5+nt*.04,rt),ut=58}if(Q==="you"&&ye){jt("pan",_t,et),J.copy(de);let pt=Mt((_t-.6)/1.1),Xt=Mt((_t-1.2)/1.8),Jt=kt.distanceTo(Me);return de.lerpVectors(J,Me,pt),ut=58+(2*Math.atan(3.5/Jt)*180/Math.PI-58)*Xt,N=Xt,ut}return ut}let N=0;function w(Q,_t,et){let It=Math.max(0,_t-Vt);N=0;let rt=jt(Ot,n?4:It,ce);if(n||(kt.x+=Math.sin(Q*.0011)*.05,kt.y+=Math.sin(Q*.0017)*.04+et*.04,de.x+=Math.sin(Q*7e-4)*.15),lt.position.copy(kt),lt.fov=rt,lt.updateProjectionMatrix(),lt.lookAt(de),Ot==="you"&&ye&&N>.05){(y||!d.ready())&&(y=!1,d.draw(x,_)),qt.copy(Me).project(lt);let nt=qt.z<1&&Math.abs(qt.x)<1.2&&Math.abs(qt.y)<1.2;c.uYou.value.set((qt.x+1)/2,(qt.y+1)/2,N,nt?1:0)}else c.uYou.value.w=0}let H=["cageLow","cageOrbit","bandLow"],at=null,ft=null,Lt=-1;function Ft(Q,_t){let et=Q.role==="side"?Q.side==="R"?_t.R:_t.L:_t.looks&&_t.looks[Q.role]||{m:"flow"};return!re&&et.m==="chart"&&(Q.role==="side"?et=Q.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:Q.role==="wall"?et={m:"vj",vj:2}:Q.role==="riser"?et={m:"vj",vj:0}:et={m:"flow"}),et}function xt(Q){if(!Q)return"";if(!re&&Q.type==="chart")return H[Math.floor($a(Math.round(Q.t0*10)+17)*H.length)];if(!re&&Q.cam&&Q.cam!=="you"&&Q.cam!=="crane"){let _t=$a(Math.round(Q.t0*10)+29);if(_t<.55)return H[Math.floor(_t/.55*H.length)]}return Q.cam||""}function Et(Q,_t,et){ft=Q;let It=xt(Q);It&&(Ot!==It||Vt!==Q.t0)&&(Ot=It,Vt=Q.t0,ce=Q.t1-Q.t0,fe=$a(Math.round(Q.t0*10)+3)),It||(Ot="");let rt=Lm[Q.tr]||0;n&&rt&&(rt=Lm.fade);for(let nt of a){let Ct=Ft(nt,Q);if(Ct.m===nt.cur.m&&(Ct.vj||0)===(nt.cur.vj||0))continue;nt.from=nt.cur,nt.cur=Ct;let Mt=nt.mat.uniforms;Mt.uModeA.value=Im[nt.from.m],Mt.uVjA.value=nt.from.vj||0,Mt.uModeB.value=Im[Ct.m],Mt.uVjB.value=Ct.vj||0,Mt.uTrType.value=rt,nt.trAt=_t,nt.trDur=ib[rt],Mt.uTr.value=nt.trDur?0:1}}function Dt(Q){re=!!Q,re&&g(),at=null}function V(Q,_t,et,It){let rt=et&&et.t!=null?et.t:Q/1e3,nt,Ct;It?S&&et?(Lt=tr.default.at(S,rt),nt=S.segs[Lt],Ct="b"+Lt):(nt=tr.default.idle(Q/1e3),Ct="i"+nt.key,Lt=-1):(nt=tr.default.standby(),Ct="standby",Lt=-1),Ct!==at&&(at=Ct,Et(nt,Q,rt));for(let Jt of a){if(!Jt.trDur)continue;let Zt=(Q-Jt.trAt-Jt.delay)/Jt.trDur;Jt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,Zt)),Zt>=1&&(Jt.trDur=0)}te=a.some(Jt=>Jt.cur.m==="crowd"||Jt.trDur&&Jt.from.m==="crowd"),te?(zt(),w(Q,S&&et?rt:Q/1e3,et&&et.hit||0)):c.uYou.value.w=0;let Mt=T&&T.beat;c.uBeatX.value=Mt?(rt-Mt[1])/(60/Mt[0]):-1,c.uBeatP.value=Mt?60/Mt[0]:.5;let ut=0,pt=null;if(M.length&&S&&et){let Jt=0,Zt=M.length;for(;Jt<Zt;){let Yt=Jt+Zt>>1;M[Yt].t+M[Yt].len<rt-.35?Jt=Yt+1:Zt=Yt}for(let Yt=Jt;Yt<M.length&&ut<Yu;Yt++){let ee=M[Yt];if(ee.t>rt+c.uSpan.value*1.05)break;c.uNotes.value[ut++].set(ee.t-rt,sb[ee.kind]||0,ee.len,ee.first?1:0),!pt&&ee.t>rt&&(pt=ee)}}c.uNoteN.value=ut,!tt&&pt&&h[pt.kind]&&$(pt.kind==="call"&&pt.label?pt.label:h[pt.kind],"NEXT",.55);let Xt=tt?1:pt?.85:0;c.uPop.value+=(Xt-c.uPop.value)*Math.min(1,_t*(Xt>c.uPop.value?12:5)),!n&&tt&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(Q-I)/300))),yt(),u.u.t.value.x=p.u.t.value.x=S&&et?rt-O:99,u.u.t.value.y=p.u.t.value.y=z}let Rt=new as,W=new Le,D=new Y,U=s?[160,240,360]:[160,240,360,480,640];function X(Q,_t,et,It){if($t+=((et||16.7)-$t)*.08,!te)return;W.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Rt.setFromProjectionMatrix(W);let rt=0;for(let Mt of a){if(Mt.cur.m!=="crowd"&&!(Mt.trDur&&Mt.from.m==="crowd"))continue;Mt.mesh.getWorldPosition(D),Mt.mesh.geometry.boundingSphere||Mt.mesh.geometry.computeBoundingSphere();let ut=Mt.mesh.geometry.boundingSphere.radius*Math.max(Mt.mesh.scale.x,Mt.mesh.scale.y);if(!Rt.intersectsSphere({center:D,radius:ut}))continue;let pt=Math.max(1,Q.position.distanceTo(D));rt=Math.max(rt,Mt.h/(2*pt*Math.tan(Q.fov*Math.PI/360))*_t)}if(rt<24)return;let nt=U.find(Mt=>Mt>=rt*1.1)||U[U.length-1];if(nt!==q&&(q=nt,Ht=It),!ht||nt!==Gt&&It-Ht>1e3){Gt=nt;let Mt=Math.round(Gt*c.uCrowdAsp.value);ht?ht.setSize(Mt,Gt):(ht=new Qn(Mt,Gt,{minFilter:Dn,magFilter:Dn,depthBuffer:!0}),c.uCrowd.value=ht.texture)}if(le=$t<18?s?20:30:$t<24?s?15:24:$t<33?12:8,rt<140&&(le=Math.min(le,15)),It-se<1e3/le-2)return;se=It;let Ct=i.getRenderTarget();i.setRenderTarget(ht),i.render(t,lt),i.setRenderTarget(Ct),Bt++}let dt={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function Z(){return ft&&(dt.type=ft.type,dt.tr=ft.tr,dt.t0=ft.t0,dt.key=Lt>=0?at:ft.key),dt.next=S&&Lt>=0&&S.segs[Lt+1]||null,dt}function it(Q){c.uLvl.value=Q}let gt=()=>c.uLvl.value;function Nt(){let Q=et=>a.filter(It=>It.role===et),_t={};for(let et of a)et.role!=="side"&&!(et.role in _t)&&(_t[et.role]=et.cur.m+(et.cur.m==="vj"?et.cur.vj:""));return{seg:Lt,type:ft?ft.type:"",cam:Ot,chartMode:re,side:Q("side").map(et=>et.cur.m+(et.cur.m==="vj"?et.cur.vj:"")),roles:_t,count:a.length,tr:a.map(et=>+et.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:Bt,hz:le,res:ht?[ht.width,ht.height]:null},notes:c.uNoteN.value,pop:F,popLvl:+c.uPop.value.toFixed(2),lyric:E,segs:S?S.segs.length:0,board:S?S.segs.map(et=>[+et.t0.toFixed(2),et.type,et.cam]):null}}function j(){ht&&(ht.dispose(),ht=null),u.dispose(),p.dispose(),f.dispose(),d.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),ne&&(ne.material.map&&ne.material.map.dispose(),ne.material.dispose(),t.remove(ne),ne=null);for(let Q of a)Q.mat.dispose()}return{add:v,finalize:b,setSong:P,setInfo:A,setLine:bt,setSeat:wt,setLevel:it,level:gt,setChartMode:Dt,currentSeg:Z,update:V,render:X,state:Nt,dispose:j,MODE_NAME:nb}}function Ja(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var ob=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),ab=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function Dm(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new cn(1,1,0,0)},n:{value:new cn(0,0,0,0)},s:{value:new Y(n,s,t?1:0)},t:{value:new cn(99,4,0,0)}};function c(){a||([r,o]=Ja(n,s),a=new vn(r),a.anisotropy=4,l.tex.value=a)}function u(d){let m=d.trim().split(/\s+/).filter(Boolean),y=Array.from(m.join("")),g=y.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(x=>Array.from(x).length))<=11)return m.map(x=>Array.from(x));let M=g<=7?1:g<=16?2:g<=27?3:4,T=Math.ceil(g/M),h=[];for(let x=0;x<g;x+=T)h.push(y.slice(x,x+T));return h}if(g<=12||m.length<2&&g<=16)return[y];let v=Math.ceil(g/2),b=0,S=1e9;for(let M=0;M<m.length-1;M++)b+=Array.from(m[M]).length,Math.abs(b-g/2)<S&&(S=Math.abs(b-g/2),v=b);return S>g*.25&&(v=Math.ceil(g/2)),[y.slice(0,v),y.slice(v)]}function p(d,m,y){c(),o.clearRect(0,0,n,s);let g=u(d).slice(0,4),v=g.reduce((h,x)=>h+x.length,0),b=Math.max(1,...g.map(h=>h.length)),S,M,T;if(t?(S=Math.min(s*.8/b,n*.9/(g.length*1.16),n*.42),M=S*1.16,T=s*.06):(S=Math.min(s*.66/g.length/1.1,n*.94/b),M=S*1.1,T=Math.max(s*.04,(s*.8-g.length*M)/2+(M-S)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(S*.86)}px ${Ar}`,o.fillStyle="#fff",g.forEach((h,x)=>h.forEach((_,P)=>{let A,L;t?(A=n/2+(g.length-1)/2*M-x*M,L=T+(P+.5)*S):(A=(n-h.length*S)/2+(P+.5)*S,L=T+x*M+S/2),o.save(),o.translate(A,L),t&&ob.has(_)&&o.rotate(Math.PI/2),t&&ab.has(_)&&o.translate(S*.3,-S*.3),o.fillText(_,0,S*.04),o.restore()})),m){let h=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${h}px ${Ar}`,!(o.measureText(m).width<=n*.92||h<=14);)h-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(S,M,T,g.length),l.n.value.set(g[0]?g[0].length:0,g[1]?g[1].length:0,g[2]?g[2].length:0,g[3]?g[3].length:0),l.t.value.z=y,l.t.value.w=v,a.needsUpdate=!0}function f(){a&&(a.dispose(),a=null)}return{u:l,draw:p,dispose:f}}function lb(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Ja(1024,256),r=new vn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let u=150;for(;s.font=`900 ${u}px ${Ar}`,!(s.measureText(l).width<=1024*.94||u<=40);)u-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=u*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${Ar}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function cb(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Ja(640,200),r=new vn(n),r.colorSpace=an,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let u=40;s.beginPath(),s.moveTo(u,8),s.arcTo(632,8,632,192,u),s.arcTo(632,192,8,192,u),s.arcTo(8,192,8,8,u),s.arcTo(8,8,632,8,u),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${Ar}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${Ar}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function ub(){let[t,e]=Ja(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${Ar}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new vn(t);return s.colorSpace=an,s}function hb(){let[i,t]=Ja(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new vn(i);return n.colorSpace=an,n}var fb=`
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
  }`,db=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  uniform vec3 uPal[8], uC1, uC2, uC3, uStageCol;
  uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHdr;
  uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${Yu}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${Yu}; i++) {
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
  }`;var pb=()=>{};function Fm(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new ze(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let f=0;f<n;f++)r[f]=f;s.setAttribute("aSeed",new nn(r,1));let o=new Ce({uniforms:{...i},transparent:!0,depthWrite:!1,blending:Tn,side:Xe,vertexShader:`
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
      }`}),a=new Je(s,o,Math.max(1,n));a.count=n;let l=new Le,c=new Y,u=new Sn,p=new Y;for(let f=0;f<n;f++){let d=e[f];l.compose(c.set(d.x,d.y,d.z),u,p.set(d.sx,d.sy,1)),a.setMatrixAt(f,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=pb,a}function Um(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var mb=["truss","pod","mh","up","back","boom","follow"],ud={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},hd={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},er={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},gb={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},Om={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},ja=32,vb=new Kt("#ffeed6"),Qa=new Kt("#f2f6ff"),qu=()=>{},zm=(i,t,e)=>Math.min(e,Math.max(t,i));function Bm(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let o=[],a=[];for(let w of mb){let H=e[w]||0;for(let at=0;at<H;at++){let ft=o.length,Lt=w!=="follow"?a.length:-1;Lt>=0&&a.push(ft),o.push({position:new Y,dir:new Y(0,w==="truss"||w==="pod"?-1:1,0),userData:{kind:w,i:at,n:H,x:H>1?at/(H-1)*2-1:0,side:at%2?1:-1,ph:at*1.7,col:at%3,idx:ft,lensIdx:Lt}})}}let l=o.length,c=a.length,u={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uPrism:{value:0},uFloorY:{value:0}},p=new sn(1,1,1,24,1,!0);p.translate(0,-.5,0);let f=new Float32Array(l*4),d=new Float32Array(l*3),m=new Float32Array(l*2),y=new Float32Array(l*3);o.forEach(({userData:{kind:w,ph:H,side:at}},ft)=>{f.set([er[w][0],er[w][1]*n,ud[w]*n,hd[w]],ft*4),y.set([Om[w][0],Om[w][1],H*at],ft*3),m[ft*2]=ud[w]*n});let g=new nn(d,3),v=new nn(m,2);p.setAttribute("aGeom",new nn(f,4)),p.setAttribute("aGobo",new nn(y,3)),p.setAttribute("aCol",g),p.setAttribute("aDyn",v);let b=new Ce({uniforms:{...t,...u},..._i,side:Vn,vertexShader:`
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
      ${ei}
      ${Ka}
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
      }`}),S=new Je(p,b,Math.max(1,l));S.count=l,S.frustumCulled=!1,S.raycast=qu,l>0&&i.add(S);let M=new sn(.18,.24,.52,8);M.translate(0,.24,0);let T=new Ln({color:"#151923",metalness:.72,roughness:.36}),h=new Je(M,T,Math.max(1,c));h.count=c,h.frustumCulled=!1,h.raycast=qu,c>0&&i.add(h);let x=new ze(1,1),_=new Float32Array(Math.max(1,c)*3),P=new Float32Array(Math.max(1,c)*4),A=new nn(_,3),L=new nn(P,4);x.setAttribute("aCol",A),x.setAttribute("aDir",L);let O=new Ce({uniforms:{...t,...u},..._i,vertexShader:`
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
      ${ei}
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
      }`}),z=new Je(x,O,Math.max(1,c));z.count=c,z.renderOrder=3,z.frustumCulled=!1,z.raycast=qu,c>0&&i.add(z);let E=new ze(2,2),k=new Float32Array(ja*4),G=new Float32Array(ja*3),K=new nn(k,4),vt=new nn(G,3);E.setAttribute("aCol",K),E.setAttribute("aGobo",vt);let tt=new Ce({uniforms:{...t,...u},..._i,side:Xe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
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
      ${ei}
      ${Ka}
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
      }`}),F=new Je(E,tt,ja);F.count=0,F.visible=!1,F.frustumCulled=!1,F.raycast=qu,i.add(F);let I=new Y,yt=new Y,bt=new Le,$=new Sn,lt=new Sn,ht=new Y(1,1,1),Gt=new Y(0,-1,0),q=new Y,Ht=new Y,se=new Y,Bt=new Y,le=new Y(0,1,0);function $t(){let w=Math.sqrt(n);a.forEach((H,at)=>{let ft=o[H],Lt=gb[ft.userData.kind]*w;I.copy(ft.position),(ft.userData.kind==="truss"||ft.userData.kind==="pod")&&(I.y-=.26),z.setMatrixAt(at,bt.compose(I,lt,yt.set(Lt,Lt,Lt)))}),z.instanceMatrix.needsUpdate=!0}let Ot=new Kt("#02b4f5"),Vt=new Kt("#ff2e7e"),ce=Ot.clone(),fe=Vt.clone(),te=Qa.clone(),re="",kt=!0,de="",qt={};function Me(w){let H=new Kt(w);return H.getHSL(qt),qt.s>.3&&qt.l<.93?H.setHSL(qt.h,Math.min(1,qt.s*1.25),zm(qt.l,.42,.54)):H}function J(w){let H=(w&&w.length?w:["#02b4f5"]).map(Me),at=Lt=>Lt.getHSL(qt).s>.3&&qt.l>.12&&qt.l<.93;Ot=H.find(at)||H[0];let ft=H.find(Lt=>at(Lt)&&Math.abs(Lt.r-Ot.r)+Math.abs(Lt.g-Ot.g)+Math.abs(Lt.b-Ot.b)>.24);ft?Vt=ft:(Ot.getHSL(qt),Vt=new Kt().setHSL((qt.h+.09)%1,.95,.56)),de||(ce.copy(Ot),fe.copy(Vt),te.copy(Qa),kt=!0)}function _e(w,H){let at=w?`${w}|${H||""}`:"";at!==de&&(de=at,w?(ce.copy(Me(w)),fe.copy(H?Me(H):Qa),te.copy(H?new Kt(H):Qa)):(ce.copy(Ot),fe.copy(Vt),te.copy(Qa)),kt=!0)}function ye(w){if(!(!kt&&w===re)){re=w,kt=!1;for(let H=0;H<l;H++){let{kind:at,i:ft,x:Lt,lensIdx:Ft}=o[H].userData,xt=ce;at==="follow"?xt=vb:at==="back"?xt=ft%2&&w!=="primary"?te:ce:w==="whiteAccent"?xt=at==="mh"||at==="pod"&&ft%2===1||at==="truss"&&ft%4===1?te:ce:w==="splitLR"?xt=Lt<0?ce:fe:w==="dual"&&(xt=at==="mh"||at==="boom"||at==="pod"?fe:ce),d.set([xt.r,xt.g,xt.b],H*3),Ft>=0&&_.set([xt.r,xt.g,xt.b],Ft*3)}g.needsUpdate=A.needsUpdate=!0}}function ne(w,H,at,ft,Lt,Ft){let{kind:xt,i:Et,x:Dt,side:V,ph:Rt}=H.userData,W=r?0:Math.sin(Lt.swing*Math.PI*.5+Rt)*.045;if(xt==="truss"||xt==="pod"){let Z=xt==="pod",it=0,gt=Z?.28:.16;if(at==="apex"){w.set(-Dt*.35,-.78,.52).normalize();return}at==="curtain"||at==="standby"?(it=Z?Dt*.12:0,gt=Z?.24:.16):at==="razor"?(it=V*(Et%3===0?.76:.34),gt=Z?.42:Et%2?.52:.24):at==="lattice"?(it=V*(Z?1.08:1.26)+Dt*.12,gt=(Z?.62:.56)+.08*Math.sin(ft*1.1+Rt)):at==="xcross"?(it=V*(Z?.92:1.18),gt=Z?.56:.52):at==="chase"?(it=V*.55,gt=Et%2?.66:.24):at==="fanout"?(it=Dt*(Z?1.05:.88),gt=(Z?.88:.8)+.12*Math.sin(ft*1.3+Rt)):at==="wave"?(it=.4*Math.sin(ft*.85+Dt*2.2),gt=.56+.38*Math.sin(ft+Dt*2.4+(Z?1.2:0))):(it=.85*Math.sin(ft*1.9+Rt),gt=.58+.42*Math.sin(ft*1.15+Rt*.85)),it+=W,w.set(Math.sin(it)*Math.sin(gt),-Math.cos(gt),Math.cos(it)*Math.sin(gt));return}if(xt==="boom"){let Z=Math.floor(Et/2),it=.04-Z*.1,gt=.12;if(at==="razor")it=Z%2?.14:-.18,gt=.28;else if(at==="lattice")it=-.22+Z*.18,gt=.68+.22*Math.sin(ft*1.15+Z);else if(at==="xcross")it=Z%2?.32:-.18;else if(at==="chase")it=-.22+Z*.24;else if(at==="fanout")it=.18+Z*.11,gt=.95;else if(at==="wave")it=.16*Math.sin(ft+Z*1.1);else if(at==="apex"){w.subVectors(Ft,H.position).normalize();return}else at==="ballyhoo"&&(it=.32*Math.sin(ft*1.7+Rt),gt=.38+.42*Math.sin(ft*1.2+Z));w.set(-V,it+W,gt).normalize();return}let D=xt==="back",U=xt==="up",X=0,dt=D?.48:U?.28:.26;if(at==="apex"){let Z=Ht.set(Ft.x,Ft.y+(xt==="mh"?9:6),Math.max(Ft.z+8,H.position.z+4));w.subVectors(Z,H.position).normalize();return}at==="curtain"||at==="standby"?X=D?Dt*.22:U?Dt*.08:Dt*.12:at==="razor"?(X=(Et%3===0?0:V*(D?.34:.46))+Dt*.08,dt+=Et%2?.14:.05):at==="lattice"?(X=V*(D?.52:.66)+Dt*.14,dt+=.18+.08*Math.sin(ft*1.2+Rt)):at==="xcross"?(X=V*(D?.38:.54),dt+=.1):at==="chase"?(X=V*(D?.22:.34)+Dt*.14,dt+=.14):at==="fanout"?(X=Dt*(D?.68:.86),dt+=(D?.24:.44)+.08*Math.sin(ft*1.3+Rt)):at==="wave"?(X=.3*Math.sin(ft+Dt*2.8),dt+=.16+.16*Math.sin(ft*.75+Dt)):(X=V*(.24+.46*(.5+.5*Math.sin(ft*1.65+Math.floor(Et/2)*.7)))+Dt*.2,dt+=.28+.32*Math.sin(ft*1.15+Rt)),X+=W,w.set(Math.sin(X),Math.cos(X)*Math.cos(dt),Math.sin(dt)).normalize()}let zt=0;function wt(w,H,at,ft){for(let Lt of ft){let Ft=(w.y-Lt.y)/-H.y,xt=w.x+H.x*Ft,Et=w.z+H.z*Ft;if(Ft>0&&xt>Lt.x0&&xt<Lt.x1&&Et>Lt.z0&&Et<Lt.z1)return zt=Lt.y,Ft}return zt=at,(w.y-at)/-H.y}function Wt(w,H,at,ft,Lt,Ft,xt,Et,Dt,V=!1){let Rt=Math.min(4.2,1/Math.max(.24,Math.abs(Lt.y)));se.set(Lt.x,0,Lt.z),se.lengthSq()<1e-4&&se.set(1,0,0),se.normalize(),Bt.crossVectors(le,se),bt.makeBasis(se.multiplyScalar(Ft*Rt),Bt.multiplyScalar(Ft),le),bt.setPosition(H,at+(V?-.18-w*.002:.035+w*.0012),ft),F.setMatrixAt(w,bt),k.set([d[xt],d[xt+1],d[xt+2],Et],w*4),G.set([y[Dt],y[Dt+1],y[Dt+2]],w*3)}function jt(w,{light:H,dt:at=.016,floorY:ft=0,decks:Lt=[],apex:Ft,follow:xt,roofY:Et=null,roofBounds:Dt=null}){u.uSpread.value=H.beamSpread,u.uGobo.value=H.goboDepth,u.uSpin.value=H.spinPhase,u.uPrism.value=H.prism||0,u.uFloorY.value=ft,_e(H.c1||null,H.c2||null),ye(H.colorMode);let V=H.preset==="ballyhoo"||H.preset==="razor"||H.preset==="lattice",Rt=r?1:1-Math.exp(-at/(V?.1:.26)),W=w.hit||0,D=Math.floor(w.swing*(H.preset==="ballyhoo"?2:1)),U=H.phaser||0,X=H.preset==="ballyhoo"?.85:.5,dt=H.sparse>0?.3:.44,Z=s>=2?18:s>=1?8:0,it=Et&&s>=1?s>=2?14:6:0,gt=0,Nt=0,j=0;for(let Q=0;Q<l;Q++){let _t=o[Q],{kind:et,i:It,x:rt,lensIdx:nt}=_t.userData,Ct=ud[et]*n,Mt=H[et]!=null?H[et]:H.truss,ut=Ct,pt=Mt*(et==="follow"||et==="back"?.88+W*.18:.78+W*.55);if(H.sparse>0&&(et==="mh"||et==="up"||et==="truss"||et==="pod")){let Jt=((D>>1)+It)%3,Zt=Math.abs(rt),Yt=((w.swing*X-Zt*1.1)%1+1)%1,ee=Yt<dt?Math.sin(Yt/dt*Math.PI):0,pe=Jt===0?1.15+.35*ee*U:1-H.sparse*(.94-.38*ee*U);pt*=pe}else if(U>.05&&(et==="mh"||et==="up"||et==="truss"||et==="pod"||et==="boom")){let Jt=Math.abs(rt),Zt=((w.swing*X-Jt*1.15)%1+1)%1,Yt=Zt<dt?Math.sin(Zt/dt*Math.PI):0,ee=1-U*.56+U*.96*Yt;if(H.chase){let pe=(D+(et==="boom"?It>>1:It)&1)===0;ee*=H.preset==="chase"?pe?1.2:.14:pe?1.1:.62}pt*=ee}else if(H.chase&&(et==="mh"||et==="up"||et==="truss"||et==="pod"||et==="boom")){let Jt=(D+(et==="boom"?It>>1:It)&1)===0;pt*=H.preset==="chase"?Jt?1.25:.08:Jt?1.12:.52}et==="follow"?(xt(_t,w,Ht),_t.dir.subVectors(Ht,_t.position),ut=_t.dir.length()*1.12,_t.dir.normalize()):(ne(q,_t,H.preset,H.sweep,w,Ft),_t.dir.lerp(q,Rt),_t.dir.lengthSq()<1e-6&&_t.dir.copy(q),_t.dir.normalize());let Xt=_t.dir;if(Xt.y<-.08&&pt>.004){let Jt=wt(_t.position,Xt,ft,Lt);if(et!=="follow"&&(ut=Math.min(Ct*1.55,Jt*1.24)),Nt<Z&&gt<ja&&Jt<Ct*1.55&&!(_t.userData.n>Z&&It%2)){let Zt=er[et][0]+(er[et][1]*n*H.beamSpread-er[et][0])*Jt/Ct,Yt=pt*hd[et]*1.35*(.38+.62*-Xt.y)/(.55+.38*Zt/2);Wt(gt,_t.position.x+Xt.x*Jt,zt,_t.position.z+Xt.z*Jt,Xt,Zt,Q*3,Yt,Q*3,!1),gt++,Nt++}}else if(Et&&Xt.y>.18&&pt>.08&&(et==="mh"||et==="up"||et==="back")){let Jt=Et(_t.position.x,_t.position.z),Zt=(Jt-_t.position.y)/Xt.y;if(Zt>4&&Zt<Ct*2.4){let Yt=_t.position.x+Xt.x*Zt,ee=_t.position.z+Xt.z*Zt;if(Jt=Et(Yt,ee),Zt=(Jt-_t.position.y)/Xt.y,Yt=_t.position.x+Xt.x*Zt,ee=_t.position.z+Xt.z*Zt,(!Dt||(Dt.r?Math.hypot(Yt-(Dt.cx||0),ee-(Dt.cz||0))<Dt.r:Math.abs(Yt)<Dt.x&&Math.abs(ee)<Dt.z))&&Zt>4&&Zt<Ct*2.4&&(ut=Math.min(ut,Zt*1.06),j<it&&gt<ja&&(It%2===0||s>=2))){let Te=Math.min(6.5*n,Math.max(1.2,(er[et][0]+(er[et][1]*n*H.beamSpread-er[et][0])*Zt/Ct)*1.35)),Ae=pt*hd[et]*.68*(.3+.7*Xt.y)*Math.max(.2,1-Zt/(Ct*2.6));Wt(gt,Yt,Jt,ee,Xt,Te,Q*3,Ae,Q*3,!0),gt++,j++}}}$.setFromUnitVectors(Gt,Xt),S.setMatrixAt(Q,bt.compose(_t.position,$,ht)),m[Q*2]=ut,m[Q*2+1]=pt,nt>=0&&(P.set([Xt.x,Xt.y,Xt.z,pt],nt*4),h.setMatrixAt(nt,bt.compose(_t.position,$,ht)))}S.instanceMatrix.needsUpdate=v.needsUpdate=L.needsUpdate=!0,c>0&&(h.instanceMatrix.needsUpdate=!0),F.count=gt,F.visible=gt>0,gt&&(F.instanceMatrix.needsUpdate=K.needsUpdate=vt.needsUpdate=!0)}function N(w){s=zm(w,0,2),u.uTier.value=s,s||(F.visible=!1)}return{beams:o,beamMesh:S,headMesh:h,lensMesh:z,poolMesh:F,placeLenses:$t,setColors:J,setTier:N,update:jt,state:()=>({beams:l,pools:F.visible?F.count:0,tier:s})}}var Ku=()=>{},xb=`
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
  }`,yb=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr, uReduce;
  ${ei}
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
  }`,_b=`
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
  }`,Mb=`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${ei}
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
  }`,km=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,bb=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${ei}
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
  }`,Sb=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uHdr, uLaserMix;
  ${ei}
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
  }`;function wb({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let M=0;M<t.length;M++){let T=t[M];if(T.kind!=="floor")continue;c=!0,T.z<a&&(a=T.z);let h=Math.max(-o,Math.min(o,T.z)),x=Math.hypot(T.x,T.z-h);x>l&&(l=x)}c||(l=s*.84,a=e+5);let u=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),p=Math.min(a-2.2,(e+a)/2),f=Math.max(0,-o-p),d=Math.sqrt(Math.max(1,u*u-f*f)),m=Math.asin(Math.min(.95,f/u)),y=[],g=(M,T,h,x,_,P)=>{for(let A=0;A<P;A++){let L=x+(_-x)*(A/P);y.push([M+Math.cos(L)*h,T+Math.sin(L)*h])}};for(let M=0;M<24;M++)y.push([-d+2*d*M/24,p]);m>.01&&g(0,-o,u,-m,0,10);for(let M=0;M<24;M++)y.push([u,-o+2*o*M/24]);g(0,o,u,0,Math.PI,48);for(let M=0;M<24;M++)y.push([-u,o-2*o*M/24]);m>.01&&g(0,-o,u,Math.PI,Math.PI+m,10);let v=[0];for(let M=0;M<y.length;M++){let T=y[M],h=y[(M+1)%y.length];v.push(v[M]+Math.hypot(h[0]-T[0],h[1]-T[1]))}let b=v[y.length]||1;function S(M){let T=(M%1+1)%1*b,h=0,x=y.length;for(;x-h>1;){let O=h+x>>1;v[O]<=T?h=O:x=O}let _=y[h],P=y[(h+1)%y.length],A=v[h+1]-v[h]||1,L=(T-v[h])/A;return{x:_[0]+(P[0]-_[0])*L,z:_[1]+(P[1]-_[1])*L,yaw:Math.atan2(P[0]-_[0],P[1]-_[1])}}return{rx:u,zFront:p,total:b,at:S}}function Tb({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function Gm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:u=[],fxCfg:p={},roofY:f=null,roofBounds:d=null,mobile:m=!1,reduce:y=!1,silhouetteTex:g,glowTex:v}){let b=p||{},S=new en;i.add(S);let M=new $e,T=null,h=0;if(b.splitScreen&&s){let{sc:$t,pos:Ot}=s,Vt=$t.w/2+.15,ce=new Ln({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),fe=new Se({color:"#5fd4ff",transparent:!0,opacity:.8,blending:Tn}),te=re=>{let kt=new en,de=new Qt(new Ee(Vt,$t.h+.2,.14),ce);kt.add(de);let qt=new Qt(new ze(.18,$t.h),fe);return qt.position.set(-re*(Vt/2-.09),0,.09),kt.add(qt),kt.position.set(Ot.x+re*(Vt/2),Ot.y,Ot.z+.12),t.add(kt),{g:kt,side:re,x0:Ot.x+re*(Vt/2),travel:Vt+1.4}};T={list:[te(-1),te(1)],seamMat:fe,doorMat:ce}}let x={uWater:{value:0}},_=null,P=!1,A=0,L=0;function O(){if(P||!b.water)return;P=!0;let $t=new Ce({uniforms:{...e,...x},transparent:!0,depthWrite:!1,blending:Tn,side:Xe,vertexShader:xb,fragmentShader:yb}),Ot=new ze(1,1);Ot.translate(0,.5,0);let Vt=m?4:6;_=new Je(Ot,$t,Vt);for(let ce=0;ce<Vt;ce++){let fe=(ce+.5)/Vt-.5;M.position.set(fe*(n.w*.78),n.h,o-.45),M.rotation.set(0,0,0),M.scale.set(2.8,12.5,1),M.updateMatrix(),_.setMatrixAt(ce,M.matrix)}_.instanceMatrix.needsUpdate=!0,_.visible=!1,_.frustumCulled=!1,_.raycast=Ku,S.add(_)}let z={uI:{value:0},uLaserCol:{value:new Kt("#dceeff")},uLaserMix:{value:0}},E=null,k=null,G=null,K=[],vt=!1;function tt(){if(vt||!b.lasers)return;vt=!0;let $t=m?16:24,Ot=new sn(.04,.22,140,6,1,!0);Ot.translate(0,-70,0);let Vt=new Float32Array($t);for(let re=0;re<$t;re++){let kt=re/($t-1)*2-1;Vt[re]=re%2?1:0,K.push({k:kt,x:kt*(n.w*.48),y:a-.15,z:r.z+1.5})}Ot.setAttribute("aAlt",new nn(Vt,1));let ce=new Ce({uniforms:{...e,...z},..._i,side:Xe,vertexShader:_b,fragmentShader:Mb});E=new Je(Ot,ce,$t),E.visible=!1,E.frustumCulled=!1,E.raycast=Ku,S.add(E);let fe=new ze(110,125);fe.translate(0,62.5,0),fe.setAttribute("aAlt",new nn(new Float32Array([0,.5,1]),1));let te=new Ce({uniforms:{...e,...z},..._i,side:Xe,vertexShader:km,fragmentShader:bb});if(k=new Je(fe,te,3),k.visible=!1,k.frustumCulled=!1,k.raycast=Ku,S.add(k),f){let re=new ze(2.6,2.6);re.rotateX(Math.PI/2),re.setAttribute("aAlt",new nn(Vt.slice(),1));let kt=new Ce({uniforms:{...e,...z},..._i,side:Xe,vertexShader:km,fragmentShader:Sb});G=new Je(re,kt,$t),G.visible=!1,G.frustumCulled=!1,G.raycast=Ku,S.add(G)}}let F=null,I=!1,yt=!1,bt=0,$=null,lt=null,ht=null,Gt=null,q=b.roam||"";function Ht(){if(!(I||!q)){if(I=!0,q==="balloon"){F=new en,lt=new Ln({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let $t=new Qt(new Ii(4.2,20,14),lt);$t.position.y=6.2,F.add($t),$=new Gi(new Ri({map:v,color:"#5fd4ff",transparent:!0,opacity:.5,blending:Tn,depthWrite:!1})),$.scale.set(14,14,1),$.position.y=6.2,F.add($);let Ot=new Se({color:"#cbd5e1"});for(let[fe,te]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let re=new Qt(new sn(.03,.03,3.2,4),Ot);re.position.set(fe,2.5,te),F.add(re)}let Vt=new Qt(new Ee(2.1,1.1,2.1),new Ln({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));Vt.position.y=.55,F.add(Vt);let ce=new Gi(new Ri({map:g,transparent:!0,depthWrite:!1}));ce.scale.set(1.12,1.68,1),ce.position.set(0,1.48,0),F.add(ce),F.visible=!1,i.add(F)}else if(q==="cart"){ht=wb({venue:c,seats:u,front:o,zBack:l}),F=new en,lt=new Ln({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let $t=new Qt(new Ee(2.2,1.4,3.4),lt);$t.position.y=.7,F.add($t);let Ot=new Qt(new Ee(2.35,.16,3.55),new Se({color:"#7dd3fc"}));Ot.position.y=1.42,F.add(Ot),$=new Gi(new Ri({map:v,color:"#5fd4ff",transparent:!0,opacity:.45,blending:Tn,depthWrite:!1})),$.scale.set(8,8,1),$.position.y=2.4,F.add($);let Vt=new Gi(new Ri({map:g,transparent:!0,depthWrite:!1}));Vt.scale.set(1.12,1.68,1),Vt.position.set(0,2.25,0),F.add(Vt),F.visible=!1,i.add(F)}}}function se($t){if(F){if(q==="balloon"){Gt=Gt||Tb({venue:c,front:o,zBack:l});let Ot=Gt.at($t);F.position.set(Ot.x,Ot.y,Ot.z)}else if(q==="cart"&&ht){let Ot=ht.at($t);F.position.set(Ot.x,.05,Ot.z),F.rotation.y=Ot.yaw}}}function Bt($t){return q?(yt=!!$t,yt&&(Ht(),se(bt)),yt):!1}function le($t,Ot,Vt,ce,fe=1,te=null){if(T){h+=((Ot?1:0)-h)*Math.min(1,$t*(y?40:1.8));let de=h<.5?2*h*h:1-Math.pow(-2*h+2,2)/2;T.list.forEach(qt=>{qt.g.position.x=qt.x0+qt.side*qt.travel*de,qt.g.visible=h<.995}),T.seamMat.color.copy(e.uC1.value),T.seamMat.opacity=(1-de)*(.45+.45*(1-ce))}let re=Ot||ce<.98;if(b.water&&(re||A>.02)){O(),re&&e.uFireK.value>.1&&(L=Math.max(L,2.4)),L>0&&(L=Math.max(0,L-$t));let kt=re&&Vt?Math.max(e.uFireK.value,L>0?Math.min(1,L*.8):0,Vt.raise>.65?(Vt.raise-.55)*1.6:0):0;A+=(kt-A)*Math.min(1,$t*(kt>A?7:2.6)),x.uWater.value=A,_&&(_.visible=A>.02)}if(b.lasers&&(re||vt)){re&&tt();let kt=re&&Vt,de=Vt&&Vt.t||0,qt=Vt&&Vt.hit||0,Me=Vt&&Vt.raise||0,J=e.uFireK.value,_e=kt?An.clamp(.24+qt*.36+Me*.36+J*.45,0,1)*fe:0;if(E){let ye=_e>.04;if(E.visible=ye,k&&(k.visible=ye),G&&(G.visible=ye),z.uI.value=_e,te&&te.laserCol?(z.uLaserCol.value.set(te.laserCol),z.uLaserMix.value=1):z.uLaserMix.value=0,ye){let ne=!!(te&&te.preset==="lattice");M.scale.set(1,1,1);for(let zt=0;zt<K.length;zt++){let wt=K[zt],Wt=y?0:Math.sin(de*(ne?1.15:.95)+wt.k*2.2)*(ne?.16:.32),jt=zt%2?1:-1,N=ne?-Math.PI*.61-zt%3*.085-Math.cos((y?0:de*.7)+zt)*.06:-Math.PI*.68-Math.cos((y?0:de*.58)+Math.abs(wt.k)*1.6)*.16,w=ne?jt*(.72+Math.abs(wt.k)*.34)+Wt:wt.k*.58+Wt,H=ne?jt*.52+wt.k*.18:wt.k*.4;if(M.position.set(wt.x,wt.y,wt.z),M.rotation.set(N,w,H),M.updateMatrix(),E.setMatrixAt(zt,M.matrix),G&&f){let at=-M.matrix.elements[4],ft=-M.matrix.elements[5],Lt=-M.matrix.elements[6],Ft=!1;if(ft>.08){let xt=f(wt.x,wt.z+35),Et=Math.min(130,Math.max(10,(xt-wt.y)/ft)),Dt=wt.x+at*Et,V=wt.z+Lt*Et;xt=f(Dt,V),Et=Math.min(130,Math.max(10,(xt-wt.y)/ft)),Dt=wt.x+at*Et,V=wt.z+Lt*Et,(!d||(d.r?Math.hypot(Dt-(d.cx||0),V-(d.cz||0))<d.r:Math.abs(Dt)<d.x&&Math.abs(V)<d.z))&&(M.position.set(Dt,f(Dt,V)-.25,V),M.rotation.set(0,0,0),M.scale.setScalar(1+qt*.5),M.updateMatrix(),G.setMatrixAt(zt,M.matrix),Ft=!0)}Ft||(M.position.set(0,-999,0),M.scale.setScalar(0),M.updateMatrix(),G.setMatrixAt(zt,M.matrix)),M.scale.set(1,1,1)}}if(E.instanceMatrix.needsUpdate=!0,G&&(G.instanceMatrix.needsUpdate=!0),k){let zt=y?0:de;for(let wt=0;wt<3;wt++){let Wt=wt-1;M.position.set(Wt*(n.w*.22),a-.3,r.z+1.8),M.rotation.set(Math.PI*.41+Math.sin(zt*.52+wt*2.1)*.09,Wt*.24+Math.cos(zt*.38+wt)*.14,Math.sin(zt*.45+wt*1.7)*.18),M.scale.set(1,1,1),M.updateMatrix(),k.setMatrixAt(wt,M.matrix)}k.instanceMatrix.needsUpdate=!0}}}}if(q&&(yt||I)){let kt=yt&&re;if(kt&&Ht(),F&&(F.visible=kt,kt)){y||(bt=(bt+$t/46)%1),se(bt);let de=e.uC1.value;lt&&lt.emissive.copy(de),$&&$.material.color.copy(de)}}}return{update:le,setRoam:Bt,triggerWater(){b.water&&(O(),L=2.4)},isRoam:()=>yt&&!!q,roamKind:()=>q,state:()=>({doors:T?+h.toFixed(2):null,water:b.water?+A.toFixed(2):null,lasers:E&&E.visible?K.length:0,roam:yt&&q?q:null})}}var Ab=`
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
  }`,Eb=`
  uniform vec3 uStageCol; uniform float uFireK, uWarmHeat, uHdr;
  varying float vAlpha; varying float vD;
  ${ei}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uStageCol, vec3(0.84, 0.95, 1.0), 0.45), vec3(1.0, 0.72, 0.35), uWarmHeat * 0.65);
    col = mix(col, vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    float gain = mix(1.0, 1.6, uHdr);
    gl_FragColor = vec4(col * gain, g * vAlpha * fogK(vD));
    #include <colorspace_fragment>
  }`,Hm=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,Cb=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer, uWarmHeat, uBlackout, uHdr;
  ${ei}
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
  }`,Rb=`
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
  }`,Pb=`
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
  }`,Ib=`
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
  }`,Lb=`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uStageCol; uniform float uHouse, uThermal, uStrobe, uHdr;
  ${ei}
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
  }`,Db=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uFireK, uHouse, uBack, uWarmHeat, uHdr;
  ${ei}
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
  }`;function Vm({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,towers:l=[],backHaze:c=null,mobile:u=!1,reduce:p=!1,glowTex:f}){let d=u?180:380,m=u?140:280,y=!1,g=null,v=null,b=null,S=[],M=null,T=null,h=null,x=null,_=null,P=null,A=null,L=null,O=null,z=null,E=u?1:2,k=99,G=0,K="wave",vt=0,tt=9,F=0,I=9,yt=9,bt=.34,$=0,lt=0,ht=9,Gt=0,q=0,Ht=0,se={dy:0,dYaw:0,dPitch:0},Bt=-99,le=new Kt,$t=new Kt("#ffffff");function Ot(){y&&(g.visible=!p&&E>=1,v.setDrawRange(0,E>=2?d:Math.round(d*.55)),S[0].visible=E>=1,S[1].visible=E>=2,E<1&&P&&(P.visible=!1),M.instanceCount=E>=2?m:Math.round(m*.6))}function Vt(){if(y)return;y=!0;let kt=new en;i.add(kt);let de=a.floor.w,qt=Math.min(95,Math.abs(o-s)+18),Me=Math.max(16,r+4);v=new mn;let J=new Float32Array(d*3),_e=new Float32Array(d*3),ye=1337,ne=()=>(ye=ye*16807%2147483647)/2147483647;for(let j=0;j<d;j++)J[j*3]=(ne()-.5)*de*1.15,J[j*3+1]=ne()*Me,J[j*3+2]=s-6+ne()*qt,_e[j*3]=ne(),_e[j*3+1]=ne(),_e[j*3+2]=ne();v.setAttribute("position",new Un(J,3)),v.setAttribute("aSeed",new Un(_e,3)),b={uPR:{value:1},uSpan:{value:[de,Me]}};let zt=new Ce({uniforms:{...e,...b},transparent:!0,depthWrite:!1,blending:Tn,vertexShader:Ab,fragmentShader:Eb});g=new yr(v,zt),g.frustumCulled=!1,g.layers.set(2),kt.add(g);let wt=Math.min(de*.95,n.w*1.85),Wt=Math.min(36,Math.max(20,qt*.42)),jt=new ze(wt,Wt);for(let j=0;j<2;j++){let Q=new Ce({uniforms:{...e,uLayer:{value:j}},transparent:!0,depthWrite:!1,blending:Tn,side:Xe,vertexShader:Hm,fragmentShader:Cb}),_t=new Qt(jt,Q);_t.rotation.x=-Math.PI/2,_t.position.set(0,n.h+.35+j*1.75,s+Wt*.32-4),_t.layers.set(2),kt.add(_t),S.push(_t)}let N=new ze(1,1,1,6);M=new Hi,M.index=N.index,M.attributes.position=N.attributes.position;let w=new Float32Array(m*3),H=new Float32Array(m*3),at=new Float32Array(m*4);for(let j=0;j<m;j++){let Q=j%4-1.5;w[j*3]=Q*(n.w*.24)+(ne()-.5)*1.4,w[j*3+1]=n.h+.3,w[j*3+2]=s-.3,H[j*3]=Q*3.8+(ne()-.5)*14,H[j*3+1]=14+ne()*13,H[j*3+2]=9+ne()*24,at[j*4]=ne()*Math.PI*2,at[j*4+1]=3.2+ne()*5.5,at[j*4+2]=ne(),at[j*4+3]=ne()*.28}M.setAttribute("aOrigin",new nn(w,3)),M.setAttribute("aVel",new nn(H,3)),M.setAttribute("aMisc",new nn(at,4)),M.instanceCount=m,T={uAge:{value:99}};let ft=new Ce({uniforms:{...e,...T},transparent:!0,depthWrite:!1,side:Xe,vertexShader:Rb,fragmentShader:Pb});h=new Qt(M,ft),h.frustumCulled=!1,h.visible=!1,kt.add(h);let Lt=u?6:8,Ft=u?3:5,xt=Lt+Ft+l.length,Et=new ze(2,2),Dt=new Hi;Dt.index=Et.index,Dt.attributes.position=Et.attributes.position,Dt.attributes.uv=Et.attributes.uv;let V=new Float32Array(xt*3),Rt=new Float32Array(xt);for(let j=0;j<Lt;j++)V.set([((j+.5)/Lt-.5)*n.w*.88,r+.12,s+.2],j*3);for(let j=0;j<Ft;j++)V.set([((j+.5)/Ft-.5)*n.w*.7,r+.28,s-.15],(Lt+j)*3);l.forEach((j,Q)=>V.set(j,(Lt+Ft+Q)*3)),Rt.fill(1,Lt),Dt.setAttribute("aPos",new nn(V,3)),Dt.setAttribute("aMode",new nn(Rt,1)),Dt.instanceCount=xt,_={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let W=new Ce({uniforms:{...e,..._},..._i,vertexShader:Ib,fragmentShader:Lb});x=new Qt(Dt,W),x.frustumCulled=!1,x.renderOrder=4,x.layers.set(2),kt.add(x),c&&(A={uBack:{value:0}},P=new Qt(new ze(c.w,c.h),new Ce({uniforms:{...e,...A},..._i,side:Xe,vertexShader:Hm,fragmentShader:Db})),P.position.set(c.x,c.y+c.h/2,c.z),P.visible=!1,P.raycast=()=>{},kt.add(P)),L=new en,L.visible=!1,L.layers.set(2);let D=new Qt(new sn(.0165,.0145,.13,14),new Ln({color:"#121622",roughness:.48,metalness:.4}));D.position.y=.065;let U=new Qt(new sn(.0205,.0175,.022,14),new Ln({color:"#cbd5e1",roughness:.22,metalness:.88}));U.position.y=.134;let X={uStickCol:{value:new Kt("#02b4f5")},uBoost:{value:0},uHdr:e.uHdr};O=new Ce({uniforms:X,vertexShader:`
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
        }`}),O.userData={u:X};let dt=new Qt(new sn(.0185,.0175,.215,16),O);dt.position.y=.252;let Z=new Qt(new sn(.013,.0185,.022,16),O);Z.position.y=.37,L.add(D,U,dt,Z),L.traverse(j=>{j.layers.set(2),j.renderOrder=8}),t.add(L),z=new en,z.visible=!1;let it=new Ln({color:"#151a28",roughness:.72,metalness:.12}),gt=new Qt(new sn(.036,.032,.11,12),it);gt.scale.set(1,1,.45),gt.position.y=.055;let Nt=new Qt(new sn(.026,.03,.14,10),it);Nt.position.y=-.06,z.add(gt,Nt),z.traverse(j=>{j.layers.set(2),j.renderOrder=8}),t.add(z),t.parent||i.add(t),Ot()}function ce(){p||(Vt(),k=0,T.uAge.value=0,h.visible=!0)}function fe(kt="wave",de={}){let qt=kt||"wave";K=qt,vt=1,G=Math.min(1,G+(qt==="sway"?.35:.78)),qt==="clap"?I=0:qt==="jump"?(bt=de.stand===!1?.11:.34,yt>.24&&(yt=0),$=Math.min(1,$+.85)):qt==="raise"?$=1:qt==="call"?(ht=0,$=Math.min(1,$+.65)):qt==="sway"?q=1:tt=0}function te(){fe("wave")}function re(kt,de,qt,{house:Me,mode:J,cmp:_e,pr:ye,light:ne}){let zt=de&&Me<.92;if(se.dy=se.dYaw=se.dPitch=0,!y){if(!zt&&k>=11)return;Vt()}b.uPR.value=ye||1,G=Math.max(0,G-kt*3),vt=Math.max(0,vt-kt*1.9),$=Math.max(0,$-kt*1.4),q=Math.max(0,q-kt*.85),tt<2&&(tt+=kt),I<2&&(I+=kt),yt<2&&(yt+=kt),ht<2&&(ht+=kt);let wt=tt<.44?tt<.13?Math.sin(tt/.13*(Math.PI/2)):Math.cos((tt-.13)/.31*(Math.PI/2)):0;F+=(wt-F)*Math.min(1,kt*22),lt+=($-lt)*Math.min(1,kt*8),Ht+=(q-Ht)*Math.min(1,kt*6),k<11?(k+=kt,T.uAge.value=k,h.visible=k<10.6):h.visible=!1,_.uThermal.value=zt&&ne?ne.blinderThermal:0,_.uStrobe.value=zt&&ne&&!p?ne.strobe:0,x.visible=_.uThermal.value>0||_.uStrobe.value>0,P&&(A.uBack.value=ne?ne.back:0,P.visible=zt&&E>=1&&A.uBack.value>.02),E>=1&&(S[0].visible=zt,S[1].visible=zt&&E>=2),g.visible=zt&&!p&&E>=1,qt&&qt.t<Bt-1&&(Bt=-99),zt&&qt&&(qt.fire||qt.raise>.88&&qt.hit>.72)&&qt.t-Bt>15&&k>10.5&&(Bt=qt.t,ce());let Wt=zt&&J==="seat"&&!_e;if(L.visible=Wt,Wt&&qt){let jt=p?0:Math.sin(qt.swing*Math.PI),N=qt.hit||0,w=qt.raise||0,H=.23,at=-.34+jt*.016+w*.022,ft=-.52-jt*.008,Lt=-.1-jt*.11-w*.06,Ft=-.08,xt=.12-jt*.025;if(p)z.visible=!1;else{F>.002&&(H-=F*.014,at+=F*.085,ft-=F*.055,Lt-=F*.38,xt+=F*.035);let Et=yt<.48?yt<.39?Math.pow(Math.max(0,Math.sin(yt/.39*Math.PI)),.88):-Math.sin((yt-.39)/.09*Math.PI)*.12:0,Dt=lt*.13+Math.max(0,Et)*.11;if(Dt>.002&&(at+=Dt,H-=Dt*.14,ft-=Dt*.12,Lt-=Dt*.95),yt<.48&&(se.dy+=Et*bt,se.dPitch+=Et*.022),ht<.4){let Rt=Math.sin(ht/.4*Math.PI);H-=Rt*.018,at+=Rt*.105,ft-=Rt*.09,Lt-=Rt*.48,se.dy+=Rt*.015}if(Ht>.004){Gt+=kt*2.8;let Rt=Math.sin(Gt)*Ht;H+=Rt*.075,at+=Math.abs(Rt)*.02,xt-=Rt*.24}let V=I<.38?Math.sin(Math.min(1,I/.065)*(Math.PI/2))*(1-Math.max(0,(I-.1)/.28)):0;if(V>.01){if(H+=(.055-H)*V,at+=(-.255-at)*V,ft+=(-.46-ft)*V,Lt+=(.26-Lt)*V,Ft+=(.26-Ft)*V,xt+=(.68-xt)*V,z.visible=!0,z.position.set(-.32+.275*V,-.34+.105*V,-.49+.03*V),z.rotation.set(.24,-.24,-.3-.4*V),I<.22){let Rt=Math.exp(-I*20)*Math.sin(I*36);se.dPitch-=Rt*.006,se.dy-=Rt*.012}}else z.visible=!1}L.position.set(H,at,ft),L.rotation.set(Lt,Ft,xt),le.copy(e.uC1.value),O.userData.u.uStickCol.value.copy(le),O.userData.u.uBoost.value=Math.min(1,N*.35+F*.45+G*.45+lt*.25)}else z&&(z.visible=!1)}return{update:re,launchConfetti:ce,cheer:fe,pump:te,getCamOffset:()=>se,cheerEnergy:()=>vt,setTier(kt){E=Math.max(0,Math.min(2,kt)),Ot()},state(){return{tier:E,confetti:y?h.visible:!1,blinders:y?x.visible:!1,thermal:y?+_.uThermal.value.toFixed(2):0,penlight:y?L.visible:!1,haze:y?S.filter(kt=>kt.visible).length:0,cheer:{action:K,energy:+vt.toFixed(2),jumping:yt<.48,clapping:I<.38}}}}}var fd=new ze(1,1);function pd(i,t){let e=new Hi;return e.index=fd.index,e.setAttribute("position",fd.getAttribute("position")),e.setAttribute("uv",fd.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new nn(new Float32Array(t*s),s))),e}var dd=`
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
`,Wm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,Nb=`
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
`,Fb=`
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
`;function Xm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=o=>`vec3(${o.map(a=>a.toFixed(3)).join(", ")})`,r=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Ce({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${dd}
      ${t?Wm:""}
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
      ${ei}
      ${dd}
      ${Nb}
      ${n?Fb:""}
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
      }`})}function Ym(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Ce({uniforms:i,transparent:!0,depthWrite:!1,blending:Tn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${ei}
      ${dd}
      ${t?Wm:""}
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
      }`})}function So(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var tl=(i,t)=>i*65536+t;function Zu(){let i=new Map;return{map:i,add(t,e,n){let s=tl(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=o;c++)for(let u=a;u<=l;u++){let p=i.get(tl(c,u));if(p){let f=p.list;for(let d=0;d<f.length;d++)if(s(f[d]))return!0}}return!1}}}var qm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function $u(i){let t=Zu(),e=new Map;for(let h=0;h<i.length;h++){let x=i[h];if(t.add(x.x,x.z,x),x.kind==="floor")continue;let _=qm(x),P=e.get(_);P||e.set(_,P=new Map);let A=P.get(x.row);A||P.set(x.row,A={block:x.block,row:x.row,y:x.y,yaw:x.yaw,ax:Math.cos(x.yaw),az:-Math.sin(x.yaw),nx:Math.sin(x.yaw),nz:Math.cos(x.yaw),t0:1/0,t1:-1/0,v:0,n:0});let L=x.x*A.ax+x.z*A.az;L<A.t0&&(A.t0=L),L>A.t1&&(A.t1=L),A.v+=x.x*A.nx+x.z*A.nz,A.n++}let n=[],s=[];for(let[h,x]of e){let _=[...x.values()].sort((A,L)=>A.y-L.y),P={key:h,rows:_};_.forEach((A,L)=>{A.v/=A.n,A.i=L,A.part=P,A.link=[null,null],A.grounded=!1,s.push(A)}),n.push(P)}let r=new Map;for(let h of s){let x=`${h.yaw.toFixed(2)}|${h.y.toFixed(1)}`,_=r.get(x);_?_.push(h):r.set(x,[h])}for(let h of s)h.inside=r.get(`${h.yaw.toFixed(2)}|${h.y.toFixed(1)}`).some(x=>x.part!==h.part&&Math.abs(x.v-h.v)<.25&&x.t0<h.t0&&x.t1>h.t1);for(let h of n)h.inside=h.rows.every(x=>x.inside);let o=(h,x,_=0)=>[h.ax*x+h.nx*(h.v+_),h.az*x+h.nz*(h.v+_)];function a(h,x,_,P,A,L){let O=Math.cos(_),z=-Math.sin(_),E=Math.sin(_),k=Math.cos(_),G=Math.hypot(P,A)+.3,K=L-.4,vt=Math.floor((h-G)/4),tt=Math.floor((h+G)/4),F=Math.floor((x-G)/4),I=Math.floor((x+G)/4),yt=t.map,bt=P+.25,$=A+.25,lt=-1/0;for(let ht=vt;ht<=tt;ht++)for(let Gt=F;Gt<=I;Gt++){let q=yt.get(tl(ht,Gt));if(!q||q.minY>K||q.maxY<=lt)continue;let Ht=q.list;for(let se=0;se<Ht.length;se++){let Bt=Ht[se];if(Bt.y>K||Bt.y<=lt)continue;let le=Bt.x-h,$t=Bt.z-x;Math.abs(le*O+$t*z)<bt&&Math.abs(le*E+$t*k)<$&&(lt=Bt.y)}}return lt}function l(h,x,_,P,A,L,O){let z=Math.cos(_),E=-Math.sin(_),k=Math.sin(_),G=Math.cos(_),K=Math.hypot(P,A)+.3,vt=Math.floor((h-K)/4),tt=Math.floor((h+K)/4),F=Math.floor((x-K)/4),I=Math.floor((x+K)/4),yt=t.map,bt=P+.23,$=A+.2;for(let lt=vt;lt<=tt;lt++)for(let ht=F;ht<=I;ht++){let Gt=yt.get(tl(lt,ht));if(!Gt||Gt.maxY+2.1<=L||Gt.minY>=O)continue;let q=Gt.list;for(let Ht=0;Ht<q.length;Ht++){let se=q[Ht];if(se.y+2.1<=L||se.y>=O)continue;let Bt=se.x-h,le=se.z-x;if(Math.abs(Bt*z+le*E)<bt&&Math.abs(Bt*k+le*G)<$)return!0}}return!1}let c=Zu(),u=1/0;for(let h of s){h.y<u&&(u=h.y);let x=Math.max(1,Math.ceil((h.t1-h.t0)/2));for(let _=0;_<=x;_++){let[P,A]=o(h,h.t0+(h.t1-h.t0)*_/x);c.add(P,A,{x:P,z:A,y:h.y})}}function p(h,x,_,P,A){let L=A-.4;if(u>L)return!1;let O=Math.cos(_),z=-Math.sin(_),E=Math.sin(_),k=Math.cos(_),G=36,K=G/2,vt=h-E*K,tt=x-k*K,F=Math.abs(O)*P+Math.abs(E)*K,I=Math.abs(z)*P+Math.abs(k)*K,yt=Math.floor((vt-F)/4),bt=Math.floor((vt+F)/4),$=Math.floor((tt-I)/4),lt=Math.floor((tt+I)/4),ht=c.map;for(let Gt=yt;Gt<=bt;Gt++)for(let q=$;q<=lt;q++){let Ht=ht.get(tl(Gt,q));if(!Ht||Ht.minY>L)continue;let se=Ht.list;for(let Bt=0;Bt<se.length;Bt++){let le=se[Bt];if(le.y>L)continue;let $t=le.x-h,Ot=le.z-x,Vt=-($t*E+Ot*k);if(Vt>.3&&Vt<G&&Math.abs($t*O+Ot*z)<P)return!0}}return!1}let f=h=>h.part.rows[0].y>=9;function d(h,x,_,P,A,L,O,z,E=!0){if(E&&a(h,x,_,P,A,L)===-1/0&&!p(h,x,_,P+(z?2.5:0),L))return{grounded:!0,h:L+.05};let k=a(h-Math.sin(_)*3,x-Math.cos(_)*3,_,P,A+3,L);return{grounded:!1,h:Math.min(L+.05,k===-1/0?2.2:Math.max(.35,O+.08,Math.min(2.2,L-k-2.1)))}}let m=[Zu(),Zu()];for(let h of s)h.end=[o(h,h.t0),o(h,h.t1)],m[0].add(h.end[0][0],h.end[0][1],h),m[1].add(h.end[1][0],h.end[1][1],h);function y(h,x){let[_,P]=h.end[x],A=x?1:-1,L=null,O=1/0;return m[1-x].near(_,P,11,z=>{if(z.part===h.part||Math.abs(z.y-h.y)>.36||z.nx*h.nx+z.nz*h.nz<.45)return!1;let E=z.end[1-x][0]-_,k=z.end[1-x][1]-P,G=Math.hypot(E,k),K=A*(E*h.ax+k*h.az),vt=Math.abs(E*h.nx+k*h.nz);if(G>11||K<.25||vt>.5+K*.6||G>9&&z.nx*h.nx+z.nz*h.nz>.995)return!1;let tt=G+Math.abs(z.y-h.y)*3;return tt<O&&(O=tt,L=z),!1}),L}let g=[],v=new Map;for(let h of s)v.set(h,y(h,0));for(let h of s){let x=y(h,1);if(!x||v.get(x)!==h)continue;let[_,P]=h.end[1],[A,L]=x.end[0],O=A-_,z=L-P,E=Math.hypot(O,z),k=Math.atan2(-z,O),G=Math.min(h.y,x.y),K={a:h,b:x,x:(_+A)/2,z:(P+L)/2,yaw:k,ax:Math.cos(k),az:-Math.sin(k),nx:Math.sin(k),nz:Math.cos(k),dist:E,y:G,grounded:!1,next:null,prev:null};E>.7&&l(K.x,K.z,k,E/2-.3,.2,G-.3,G-.01)||(h.link[1]=x.link[0]=K,g.push(K))}for(let h of g){let x=h.a.part.rows[h.a.i+1],_=h.b.part.rows[h.b.i+1],P=x&&x.link[1]||null;P&&P.b.part===h.b.part?(h.next=P,P.prev=h):_&&_.link[0]&&_.link[0].a.part===h.a.part&&(h.next=_.link[0],_.link[0].prev=h)}let b=(h,x)=>h.i===0&&h.y>x.y+.1;for(let h of s)h.open=[0,1].map(x=>{if(h.link[x])return!1;let[_,P]=h.end[x],A=x?1:-1;return!m.some(L=>L.near(_,P,2.2,O=>O.part!==h.part&&Math.abs(O.y-h.y)<=1.2&&!b(O,h)&&O.end.some(z=>{let E=z[0]-_,k=z[1]-P,G=A*(E*h.ax+k*h.az);return G>.3&&G<2.05&&Math.abs(E*h.nx+k*h.nz)<.65})))});function S(h,x){let[_,P]=h.end[x],A=x?1:-1,L=1/0;for(let k of m)k.near(_,P,2.6,G=>{if(G.part===h.part||Math.abs(G.y-h.y)>7||b(G,h))return!1;for(let K of G.end){let vt=K[0]-_,tt=K[1]-P,F=A*(vt*h.ax+tt*h.az);F>.2&&F<2.6&&Math.abs(vt*h.nx+tt*h.nz)<.7&&F<L&&(L=F)}return!1});let O=L<2.6?Math.max(0,L/2+.12-.35):0;if(O<.05)return 0;let[z,E]=o(h,x?h.hi+O/2:h.lo-O/2);return l(z,E,h.yaw,O/2,.3,h.y-.35,h.y-.01)?0:O}let M=[],T=(h,x,_,P,A,L,O)=>{let z=.375+A,E=(.375-A)/2;M.push({x:x+h.nx*E,y:L-O.h/2,z:_+h.nz*E,yaw:h.yaw,w:P,h:O.h,d:z,grounded:O.grounded})};for(let h of s){let x=h.part.rows,_=x[h.i-1],P=x[h.i+1];h.lo=h.t0-.35,h.hi=h.t1+.35;let A=P?h.v-P.v:0,L=A>.575+.375-.03&&A<=1.35?A-.375+.03:.575;if(_&&_.v-h.v<1.35)for(let[G,K,vt]of[[0,h.t0,_.t0],[1,h.t1,_.t1]]){let tt=G?vt-K:K-vt;if(tt<.3||tt>4)continue;let F=(K+vt)/2+(G?.4:-.4),[I,yt]=o(h,F);l(I,yt,h.yaw,Math.max(.05,tt/2-.1),.4,h.y-.5,h.y-.01)||l(I,yt,h.yaw,tt/2,.25,h.y-.01,h.y+.05)||(G?h.hi=vt+.35:h.lo=vt-.35)}h.link[0]||(h.lo-=S(h,0)),h.link[1]||(h.hi+=S(h,1));let O=h.hi-h.lo,[z,E]=o(h,(h.lo+h.hi)/2),k=d(z,E,h.yaw,O/2,.45,h.y,P?P.y-h.y:0,f(h));h.grounded=k.grounded,h.bottom=h.y-k.h,T(h,z,E,O,L,h.y,k)}for(let h of g){if(h.dist<.72){h.grounded=h.a.grounded&&h.b.grounded,h.bottom=Math.max(h.a.bottom,h.b.bottom);continue}let x=.575;h.next&&(x=Math.max(x,Math.min(9,-((h.next.x-h.x)*h.nx+(h.next.z-h.z)*h.nz)-.375+.06)));let _=h.dist-.2,P=(.375-x)/2,A=(.375+x)/2;for(;_>.3&&l(h.x+h.nx*P,h.z+h.nz*P,h.yaw,_/2,A-.2,h.y-.35,h.y-.01);)_-=.2;if(_<=.3)continue;let L=h.a.grounded&&h.b.grounded,O=d(h.x,h.z,h.yaw,_/2,.45,h.y,h.next?h.next.y-h.y:0,f(h.a),L);L||(O.h=Math.min(O.h,Math.max(.35,h.y-Math.max(h.a.bottom,h.b.bottom)))),h.grounded=O.grounded,h.bottom=h.y-O.h,T(h,h.x,h.z,_,x,h.y-.004,O)}return{rows:s,parts:n,links:g,treads:M,at:o,rowOf:new Map(s.map(h=>[`${h.part.key}|${h.row}`,h]))}}function Km(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${qm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),o=-Math.sin(s),a=1/0,l=-1/0,c=0,u=0;for(let m of n){let y=m.x*r+m.z*o;a=Math.min(a,y),l=Math.max(l,y),c+=m.x,u+=m.z}let p=c/n.length,f=u/n.length,d=(a+l)/2-(p*r+f*o);e.push({x:p+r*d-Math.sin(s)*.1,y:n[0].y-2.2/2,z:f+o*d-Math.cos(s)*.1,yaw:s,w:l-a+.7,h:2.2,d:.95})}return e}var To=[0,23.5],Ju=4,md=()=>{};function Ub(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],u=Math.hypot(l,c)||1;l/=u,c/=u;let p=-c,f=l;p*(To[0]-t[r][0])+f*(To[1]-t[r][1])<0&&(p=-p,f=-f),s.push([p,f])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),u=l-c,p=t[c],f=t[Math.min(e-1,c+1)],d=s[c],m=s[Math.min(e-1,c+1)],y=d[0]+(m[0]-d[0])*u,g=d[1]+(m[1]-d[1])*u,v=Math.hypot(y,g)||1;return y/=v,g/=v,{x:p[0]+(f[0]-p[0])*u+y*o,z:p[1]+(f[1]-p[1])*u+g*o,nx:y,nz:g,yaw:Math.atan2(y,g)}}}}var ju=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function wo(i){let t=Math.max(0,Math.min(ju.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return ju[e]+(ju[e+1]-ju[e])*n}var Ob=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],zb=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function Zm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function Bb(i){return i<32.5?Zm(Ob,i):i>287.22?Zm(zb,i):12.05}var kb=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function Gb(i){let t=6;for(let[e,n,s]of kb)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function Hb(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function Vb(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var $m=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],Wb=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],Xb=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function Yb(i){let t={};for(let[F,I]of Object.entries(i.frames||{}))t[F]=Ub(I);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new $e;e.rotation.order="YXZ";let n=(F,I,yt,bt,$,lt,ht,Gt,q=0)=>{e.position.set(I,yt,bt),e.rotation.set(q,$,0),e.scale.set(lt,ht,Gt),e.updateMatrix(),F.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],u=[],p=[],f=[],d=[],m=[],y=[],g=[],v=[],b=[],S=(F,I,yt,bt,$)=>{let lt=new Kt($),ht=g.length/3;for(let Gt of[F,I,yt,bt])g.push(Gt[0],Gt[1],Gt[2]),v.push(lt.r,lt.g,lt.b);b.push(ht,ht+1,ht+2,ht,ht+2,ht+3)};function M({frame:F,u0:I,u1:yt,vFrontFn:bt,vBackFn:$,yOfV:lt,ground:ht,soffitThick:Gt=.85,rearTopY:q,step:Ht=2,topCol:se="#5a5e66",wallCol:Bt="#4a4e57",fasciaCol:le="#7d828c"}){let $t=Math.max(2,Math.ceil((yt-I)/Ht)),Ot=[];for(let fe=0;fe<=$t;fe++){let te=I+(yt-I)*fe/$t,re=bt(te),kt=$(te);if(re<=kt+.3){Ot.push(null);continue}let de=F.pose(te,re),qt=F.pose(te,kt),Me=lt(re)-.16,J=lt(kt)-.16,_e=ht?0:Me-Gt,ye=ht?0:J-Gt;Ot.push({u:te,vf:re,vb:kt,pf:de,pb:qt,yf:Me,yb:J,yfBot:_e,ybBot:ye,ft:[de.x,Me,de.z],fb:[de.x,_e,de.z],bt:[qt.x,J,qt.z],bb:[qt.x,ye,qt.z],rt:[qt.x,Math.max(J+1.2,q||J+2.4),qt.z]})}for(let fe=0;fe<Ot.length-1;fe++){let te=Ot[fe],re=Ot[fe+1];!te||!re||(S(te.ft,re.ft,re.bt,te.bt,se),ht||S(te.bb,re.bb,re.fb,te.fb,"#4e535d"),S(te.fb,re.fb,re.ft,te.ft,ht?Bt:le),S(re.bb,te.bb,te.rt,re.rt,Bt),Math.abs(re.vb-te.vb)>.6&&S(te.bb,re.bb,re.rt,te.rt,Bt))}let Vt=Ot.find(Boolean),ce=Ot.slice().reverse().find(Boolean);Vt&&(S(Vt.fb,Vt.ft,Vt.bt,Vt.bb,Bt),S(Vt.bb,Vt.bt,Vt.rt,[Vt.pb.x,Vt.ybBot,Vt.pb.z],Bt)),ce&&S(ce.bt,ce.ft,ce.fb,ce.bb,Bt)}function T({frame:F,u0:I,u1:yt,vFrontFn:bt,yOfV:$,ledgeH:lt=.62,topH:ht=1.14,bars:Gt=4,step:q=2.6,withLedge:Ht=!0,wallDown:se=!1}){let Bt=Math.max(1,Math.ceil((yt-I)/q)),le=0;for(let $t=0;$t<Bt;$t++){let Ot=I+(yt-I)*$t/Bt,Vt=I+(yt-I)*($t+1)/Bt,ce=bt(Ot),fe=bt(Vt),te=F.pose(Ot,ce),re=F.pose(Vt,fe),kt=$(ce),de=$(fe),qt=re.x-te.x,Me=re.z-te.z,J=de-kt,_e=Math.hypot(qt,Me);if(_e<.05)continue;let ye=(te.x+re.x)/2,ne=(te.z+re.z)/2,zt=(kt+de)/2,wt=-Me/_e,Wt=qt/_e;wt*te.nx+Wt*te.nz<0&&(wt=-wt,Wt=-Wt);let jt=Math.atan2(wt,Wt),N=_e+.06,w=Math.hypot(_e,J)+.05;if(Ht)if(se){let H=zt+lt;n(a,ye,H/2,ne,jt,N,H,.28),n(o,ye,zt+lt+.04,ne,jt,N,.08,.32)}else n(r,ye,zt+lt/2-.06,ne,jt,N,lt+.12,.22),n(o,ye,zt+lt+.03,ne,jt,N,.06,.25);if(Gt>0){let H=lt+.11;for(let at=0;at<Gt;at++){let ft=zt+H+at*(ht-H)/Math.max(1,Gt-1),Lt=at===Gt-1?.032:.016;n(u,ye,ft,ne,jt,w,Lt,Lt)}}else ht>lt+.05&&n(u,ye,zt+ht,ne,jt,w,.034,.034);if(le+=_e,$t===0||$t===Bt-1||le>=1.8){le=0;let H=Math.max(.14,ht-lt+.04);n(p,te.x,kt+lt+H/2-.02,te.z,jt,.038,H,.038)}}}let h=(F,I,yt,bt,$,lt,ht,Gt,q=4.5)=>{let Ht=Math.max(1,Math.ceil(Math.abs(bt-yt)/q));for(let se=0;se<Ht;se++){let Bt=yt+(bt-yt)*se/Ht,le=yt+(bt-yt)*(se+1)/Ht,$t=I.pose(Bt,$),Ot=I.pose(le,$),Vt=I.pose((Bt+le)/2,$),ce=Math.hypot(Ot.x-$t.x,Ot.z-$t.z)+.08;n(F,Vt.x,lt,Vt.z,Vt.yaw,ce,ht,Gt)}},x=F=>.12+(Math.max(1,Math.min(38,38-(F-.35)/.855))-1)/37*(6.53-.12),_=F=>F>=79.8&&F<=128||F>=190.9&&F<=239.9?27.6:F>=128&&F<=140.6||F>=178.8&&F<=190.9?16.5:F>140.6&&F<178.8?28.4:wo(F);M({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:wo,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:wo,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2});let P=F=>{let I=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(F<=0)return I[0][1];for(let yt=0;yt<I.length-1;yt++)if(F<=I[yt+1][0])return I[yt][1]+(F-I[yt][0])/(I[yt+1][0]-I[yt][0])*(I[yt+1][1]-I[yt][1]);return I[I.length-1][1]};for(let F of[1,-1]){let I=[[F*38,29.09],[F*54.91,4.67],[F*72.9,-13.3]],yt=[0,29.7033,55.1308];for(let bt=0;bt<2;bt++){let $=I[bt],lt=I[bt+1],ht=yt[bt],Gt=yt[bt+1],q=10;for(let Ht=0;Ht<q;Ht++){let se=Ht/q,Bt=(Ht+1)/q,le=(se+Bt)/2,$t=$[0]+(lt[0]-$[0])*se,Ot=$[1]+(lt[1]-$[1])*se,Vt=$[0]+(lt[0]-$[0])*Bt,ce=$[1]+(lt[1]-$[1])*Bt,fe=ht+(Gt-ht)*le,te=P(fe),re=Vt-$t,kt=ce-Ot,de=Math.hypot(re,kt)+.06,qt=-kt/de,Me=re/de;qt*(To[0]-($t+Vt)/2)+Me*(To[1]-(Ot+ce)/2)<0&&(qt=-qt,Me=-Me);let J=Math.atan2(qt,Me),_e=($t+Vt)/2,ye=(Ot+ce)/2;n(a,_e,te/2,ye,J,de,te,.34),n(o,_e,te+.04,ye,J,de,.08,.38),fe>=20&&(n(u,_e,te+.24,ye,J,de,.045,.045),Ht%2===0&&n(p,$t,te+.14,Ot,J,.036,.22,.036))}}}T({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:wo,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:wo,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let A=F=>11.32+(Math.max(1,Math.min(19,19-(F- -4.005)/.845))-1)/18*(18.35-11.32),L=F=>Bb(F)+.3;M({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:L,vBackFn:()=>-4.65,yOfV:A,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),T({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:L,yOfV:A,ledgeH:.56,topH:1.08,bars:4,step:2.8});let O=F=>15.62+(Math.max(12,Math.min(15,15-F/.845))-12)/3*(16.79-15.62);M({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:O,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2}),M({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:O,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2});let z=F=>20.64+(Math.max(1,Math.min(8,8-(F- -4.01)/.87))-1)/7*(24.14-20.64);for(let[F,I]of[[61.8,113.4],[206.1,257.6]])M({frame:t.IN,u0:F,u1:I,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:z,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),T({frame:t.IN,u0:F,u1:I,vFrontFn:()=>3.12,yOfV:z,ledgeH:.56,topH:1.08,bars:4,step:2.8});let E=F=>26.84+(Math.max(1,Math.min(7,7-(F- -9.74)/.87))-1)/6*(30.32-26.84);M({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:E,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),T({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:E,ledgeH:.56,topH:1.08,bars:4,step:2.8});let k=F=>33.11+(Math.max(1,Math.min(18,18-(F- -27.26)/.87))-1)/17*(42.49-33.11);M({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:Gb,yOfV:k,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),T({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:k,ledgeH:.56,topH:1.08,bars:4,step:2.8});let G=F=>2.83+(Math.max(1,Math.min(14,14-(F-.26)/.87))-1)/13*(6.73-2.83);M({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:Hb,yOfV:G,ground:!0,rearTopY:9.6,step:2.5}),T({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:G,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let K=F=>9.5+(Math.max(1,Math.min(19,19-(F- -12.33)/.87))-1)/18*(18.77-9.5);M({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:Vb,yOfV:K,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),T({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:K,ledgeH:.5,topH:1.2,bars:4,step:3});let vt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let F of[1,-1]){let I=F*72.39,yt=-19.12;n(s,I,10.325,yt,0,.32,20.65,.32);let bt=F>0?Math.PI*.25:-Math.PI*.25,$=I-F*.28,lt=yt-.28,ht=I-F*.54,Gt=yt-.54;n(s,ht,12.36,Gt,bt,.06,16.54,.06);for(let q of vt)n(s,$,q,lt,bt,.72,.08,.06);n(f,$,12.36,lt,bt,.68,16.4,.02)}let tt=null;for(let F=0;F<$m.length;F++){let I=$m[F],yt=wo(I)+.12,bt=t.IN2.pose(I,yt);if(n(l,bt.x,3.02,bt.z,bt.yaw,.075,5.15,.075),F%2===0&&n(l,bt.x+bt.nx*.2,5.15,bt.z+bt.nz*.2,bt.yaw,.22,.58,.2),tt&&Math.abs(I-tt.u)<12){let $=(bt.x+tt.x)/2,lt=(bt.z+tt.z)/2,ht=Math.hypot(bt.x-tt.x,bt.z-tt.z),Gt=Math.atan2(bt.nx+tt.nx,bt.nz+tt.nz);n(l,$,5.58,lt,Gt,ht,.03,.03),n(y,$,3.25,lt,Gt,ht,4.6,.02)}tt={u:I,x:bt.x,z:bt.z,nx:bt.nx,nz:bt.nz}}for(let[F,I]of[[79.8,128],[190.9,239.9]])h(a,t.IN2,F,I,32,.78,1.56,.34,4),h(o,t.IN2,F,I,32,1.58,.08,.38,4),h(l,t.IN2,F,I,29.8,.32,.64,4.2,5);for(let F of[128.05,140.55,178.85,190.85])for(let yt=0;yt<6;yt++){let bt=yt/6,$=(yt+1)/6,lt=32.2-(bt+$)/2*15.6,ht=1.48+(bt+$)/2*2.15,Gt=t.IN2.pose(F,lt);n(a,Gt.x,ht/2,Gt.z,Gt.yaw,.3,ht,15.6/6+.08)}h(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let F=16;F<=304;F+=3.6){let I=t.IN2.pose(F,6.4);n(a,I.x,10.22,I.z,I.yaw,.46,.48,10.8)}for(let F=22;F<=298;F+=9.5){let I=t.IN2.pose(F,11.2);n(l,I.x,9.92,I.z,I.yaw,.5,.45,.95)}h(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),h(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),h(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),h(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),h(u,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),h(f,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),h(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),h(d,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let F=0;F<=18;F++){let I=113.4+92.69999999999999*F/18,yt=t.IN.pose(I,-7.25);n(r,yt.x,24.15,yt.z,yt.yaw,.26,4.25,.42);let bt=t.IN.pose(I,-3.28);n(p,bt.x,22.84,bt.z,bt.yaw,.04,.28,.04)}h(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),h(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),h(f,t.OUT,38,197.5,-10,25.8,2.55,.08,6),h(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),h(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let F of Wb){let I=t.OUT.pose(F,-15);n(r,I.x,21.75,I.z,I.yaw,.54,5.2,.54);let yt=t.OUT.pose(F,-12);n(d,yt.x,21.35,yt.z,yt.yaw,1.4,.14,.28)}for(let F of Xb){let I=t.OUT.pose(F,-9.4);n(r,I.x,25.85,I.z,I.yaw,.42,2.85,.95)}for(let F of[1,-1]){let I=F*(50.2*Math.PI/180),yt=104.5,bt=To[0]+Math.sin(I)*yt,$=To[1]-Math.cos(I)*yt,lt=Math.atan2(-Math.sin(I),Math.cos(I));n(r,bt,18.6,$,lt,19.5,17.5,2.2),n(o,bt-Math.sin(I)*1.18,18.35,$+Math.cos(I)*1.18,lt,20,.48,.55),n(o,bt-Math.sin(I)*1.18,23.85,$+Math.cos(I)*1.18,lt,20,.48,.55),n(l,bt,31.1,$,lt,14.2,7.5,1.4);for(let ht of[-1,1]){let Gt=Math.cos(I)*(ht*8.4),q=Math.sin(I)*(ht*8.4);n(r,bt+Gt,31.1,$+q,lt,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),h(m,t.IN2,32.3,287,12.46,11.25,.96,.14,5),h(m,t.IN,62,110,3.22,20.68,.88,.14,5),h(m,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),h(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),h(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),h(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),h(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:g,col:v,idx:b},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:u,posts:p,glass:f,warmGlow:d,ribbon:m,netMesh:y}}function Jm(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new Je(i,t,s),o=new Kt,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let u=0;u<c.length;u++)r.setMatrixAt(a,c[u]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=md,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function el(i,t,e,n){if(!e.length)return null;let s=new Je(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=md,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function jm({scene:i,venue:t}){let e=Yb(t);if(!e)return null;let n=new mn;n.setAttribute("position",new He(e.bowl.pos,3)),n.setAttribute("color",new He(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new Qt(n,new we({vertexColors:!0,side:Xe}));s.raycast=md,s.frustumCulled=!1,i.add(s);let r=new Ee(1,1,1),o=new Ee(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let p=0;p<a.count;p++){let f=a.getY(p)>0?1.1:.5;l[p*3]=l[p*3+1]=l[p*3+2]=f}o.setAttribute("color",new Un(l,3));let c=new we({vertexColors:!0}),u=[Jm(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),Jm(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],Ju),el(r,new we({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),el(r,new Se({color:"#5e1c26"}),e.ribbon),el(r,new Se({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,Ju),el(r,new Se({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Xe}),e.glass,Ju),el(r,new Se({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Xe}),e.netMesh,Ju)];for(let p of u)p&&i.add(p);return[s,...u]}var Ao=4,qb=()=>{},Qu=[0,53.5],gd=100,nl=122,vd=Math.SQRT1_2;function Kb(){let i=gd*vd,t=(i*i+i*i-nl*nl)/(2*(i-nl)),e=nl-t,n=Qu[1]-(nl-e),s=[-i,Qu[1]-i],r=[i,Qu[1]-i],o=Math.atan2(s[1]-n,s[0]),a=Math.atan2(r[1]-n,r[0]);return{r:e,cx:0,cz:n,lf:s,rf:r,aL:o,aR:a}}var il=new $e;function ci(i,t,e,n,s,r,o,a,l=0){il.position.set(t,e,n),il.rotation.set(l,s,0,"YXZ"),il.scale.set(r,o,a),il.updateMatrix(),i.push(il.matrix.clone())}function Zb(i){let[t,e]=i.dir,n=[e,-t];return n[0]*i.c[0]+n[1]*i.c[1]>=0?n:[-e,t]}function sl(i,t,e){let n=[];for(let s of i.blocks||[]){if(!s.id||!s.id.startsWith(t)||e&&!e(s))continue;let r=s.parts&&s.parts[0];if(!r||!r.bands||!r.bands.length)continue;let o=r.bands[0],[a,l]=Zb(r),c=o.d0||0,u=r.c[0]+a*c,p=r.c[1]+l*c,[f,d]=r.slots,m=(d-f+1)*(r.pitch||.55),y=Math.atan2(-a,-l);n.push({id:s.id,x:u,y:o.y0,z:p,nx:a,nz:l,w:m,yaw:y})}return n}function $b(i){let t={greenPad:[],yellow:[],poleWing:[],backscreen:[],fascia:[],suiteFrame:[],suiteGlass:[],suiteGlow:[],concrete:[],netPosts:[]},e=Kb(),n=e.r+.55,s=44,r=e.aL+.035,a=e.aR-.035-r,l=Math.abs(a)*n/s+.14;for(let y=0;y<s;y++){let g=r+(y+.5)/s*a,v=e.cx+n*Math.cos(g),b=e.cz+n*Math.sin(g),S=-Math.cos(g),M=-Math.sin(g),T=Math.atan2(S,M);Math.abs(v)<12.2&&b<-64?(ci(t.backscreen,v-S*.45,4.3,b-M*.45,T,l,8.6,.55),ci(t.yellow,v,3.92,b,T,l,.14,.14)):(ci(t.greenPad,v,1.92,b,T,l,3.84,.36),ci(t.yellow,v,3.9,b,T,l,.14,.14))}for(let y of[-1,1]){let g=y*gd*vd,v=Qu[1]-gd*vd;ci(t.yellow,g,10,v,0,.34,20,.34);let b=y>0?Math.PI*.25:-Math.PI*.25;ci(t.poleWing,g-y*.42,12,v+.42,b,1.05,15.6,.06)}let c=sl(i,"C",y=>y.id==="C48")[0],u=sl(i,"C",y=>y.id==="C50")[0];if(c&&u){let g=Math.hypot(c.x,c.z-38)+.45,v=Math.atan2(c.z-38,c.x)+.045,b=Math.atan2(u.z-38,u.x)-.045,S=16,M=(b-v)/S,T=Math.abs(M)*g+.16;for(let h=0;h<S;h++){let x=v+(h+.5)*M,_=g*Math.cos(x),P=38+g*Math.sin(x),A=-Math.cos(x),L=-Math.sin(x),O=Math.atan2(A,L);if(ci(t.fascia,_,13.85,P,O,T,.9,.42),ci(t.suiteFrame,_,17.3,P,O,T,.34,.58),ci(t.suiteGlass,_-A*.18,15.72,P-L*.18,O,T-.14,2.82,.12),ci(t.suiteGlow,_-A*.55,16.55,P-L*.55,O,T*.72,.42,.1),h>0){let z=v+h*M,E=g*Math.cos(z),k=38+g*Math.sin(z);ci(t.suiteFrame,E-A*.14,15.72,k-L*.14,O,.22,3,.32)}}}let p=sl(i,"C");for(let y of p)ci(t.fascia,y.x,y.y-.48,y.z,y.yaw,y.w+.35,.86,.36);let f=sl(i,"D");for(let y of f)ci(t.fascia,y.x,y.y-.31,y.z,y.yaw,y.w+.4,.6,.38);let d=sl(i,"A");for(let y of d){let g=Number(y.id.slice(1)),v=-y.nx,b=-y.nz;(g>=15&&g<=22||g>=28&&g<=35)&&ci(t.concrete,y.x+v*1.45,.52,y.z+b*1.45,y.yaw,y.w+.15,1.04,2.2),(g>=7&&g<=21&&g%2===1||g>=29&&g<=43&&g%2===1)&&ci(t.netPosts,y.x+v*.35,y.y+2.4,y.z+b*.35,y.yaw,.07,5.2,.07)}let m=i.shell&&i.shell.plan;if(m&&m.r){let y=m.center?m.center[0]:0,g=m.center?m.center[1]:8.5,v=m.r-1,b=24;for(let S=0;S<b;S++){let M=S/b*Math.PI*2,T=y+v*Math.cos(M),h=g+v*Math.sin(M),x=Math.atan2(-Math.cos(M),-Math.sin(M));ci(t.concrete,T,27.5,h,x,.95,22,.95)}}return t}function Jb(i,t,e,n){if(!e||!e.length)return null;let s=new Je(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=qb,n!=null&&s.layers.set(n),s}function Qm({scene:i,venue:t}){let e=$b(t),n=new Ee(1,1,1),s=[[n,new we({color:"#173c2a"}),e.greenPad,null],[n,new we({color:"#151923"}),e.backscreen,null],[n,new Se({color:"#f6cf33"}),e.yellow,null],[n,new Se({color:"#f6cf33",transparent:!0,opacity:.34,side:Xe,depthWrite:!1}),e.poleWing,Ao],[n,new we({color:"#8c93a0"}),e.fascia,null],[n,new we({color:"#3b414d"}),e.suiteFrame,Ao],[n,new Se({color:"#7aa4cc",transparent:!0,opacity:.24,depthWrite:!1}),e.suiteGlass,Ao],[n,new Se({color:"#f6cf94",transparent:!0,opacity:.42}),e.suiteGlow,Ao],[n,new we({color:"#525864"}),e.concrete,Ao],[n,new we({color:"#222730"}),e.netPosts,Ao]];for(let[r,o,a,l]of s){let c=Jb(r,o,a,l);c&&i.add(c)}return e}var Eo=4,jb=()=>{},nr=Math.PI/180,xd=77.3,th=43.75,rl=new $e;function fi(i,t,e,n,s,r,o,a,l=0){rl.position.set(t,e,n),rl.rotation.set(l,s,0,"YXZ"),rl.scale.set(r,o,a),rl.updateMatrix(),i.push(rl.matrix.clone())}function Qb(){let t=-2*th,e=th*th-xd*xd,n=(-t+Math.sqrt(t*t-8*e))/4,s=th-n,r=Math.atan2(n,-s)/nr;return{x:n,z:s,degFromCF:r}}function tS(i){let t={bluePad:[],yellow:[],poleWing:[],backscreen:[],fascia:[],suiteFrame:[],suiteGlass:[],suiteGlow:[],concrete:[],netPosts:[]},e=Qb(),n=xd-.15,s=48,r=e.degFromCF-2.2,a=r*2*nr*n/s+.14;for(let x=0;x<s;x++){let _=-r+(x+.5)/s*(r*2),P=_*nr,A=n*Math.sin(P),L=-n*Math.cos(P),O=-Math.sin(P),z=Math.cos(P),E=Math.atan2(O,z);Math.abs(_)<9.5?(fi(t.backscreen,A-O*.25,3.3,L-z*.25,E,a,6.6,.45),fi(t.yellow,A,4.02,L,E,a,.15,.15)):(fi(t.bluePad,A,1.98,L,E,a,3.96,.36),fi(t.yellow,A,4.03,L,E,a,.15,.15))}for(let x of[-1,1]){let _=x*e.x,P=e.z;fi(t.yellow,_,10,P,0,.34,20,.34);let A=x>0?Math.PI*.25:-Math.PI*.25;fi(t.poleWing,_-x*.42,12,P+.42,A,1.05,15.6,.06)}let l=i.shell&&i.shell.plan,c=l&&l.center?l.center[0]:0,u=l&&l.center?l.center[1]:-1,p=94.1,f=[{yBase:24.45,h:2.35},{yBase:27.05,h:2.35},{yBase:29.65,h:2.15}],d=44,y=224/d,g=y*nr*p+.12;for(let x=0;x<d;x++){let _=-112+(x+.5)*y,P=Math.abs(_);if(P<6.8||Math.abs(P-62)<8.5)continue;let A=_*nr,L=c+p*Math.sin(A),O=u+p*Math.cos(A),z=-Math.sin(A),E=-Math.cos(A),k=Math.atan2(z,E);for(let G of f)fi(t.fascia,L,G.yBase,O,k,g,.34,.52),fi(t.suiteGlass,L-z*.16,G.yBase+G.h*.52,O-E*.16,k,g-.14,G.h-.38,.1),fi(t.suiteGlow,L-z*.48,G.yBase+G.h*.74,O-E*.48,k,g*.68,.28,.08),fi(t.suiteFrame,L+Math.cos(A)*(g*.48)-z*.1,G.yBase+G.h*.52,O-Math.sin(A)*(g*.48)-E*.1,k,.18,G.h,.26);fi(t.suiteFrame,L,31.88,O,k,g,.26,.55)}let v=64,b=Math.PI*2*77.7/v+.12;for(let x=0;x<v;x++){let _=(x+.5)/v*Math.PI*2,P=77.7*Math.sin(_),A=-77.7*Math.cos(_),L=Math.atan2(-Math.sin(_),Math.cos(_));fi(t.fascia,P,14.12,A,L,b,.72,.36)}let S=36,M=72.5*nr,T=287.5*nr,h=(T-M)*63.85/S+.12;for(let x=0;x<S;x++){let _=M+(x+.5)/S*(T-M),P=63.85*Math.sin(_),A=-63.85*Math.cos(_),L=Math.atan2(-Math.sin(_),Math.cos(_));fi(t.fascia,P,3.12,A,L,h,.52,.34)}for(let[x,_]of[[84,162],[198,276]])for(let P=x;P<=_;P+=13){let A=P*nr,L=51.4*Math.sin(A),O=-51.4*Math.cos(A);fi(t.netPosts,L,2.75,O,0,.07,5.5,.07)}if(l&&l.r){let x=l.r-.9,_=24;for(let P=0;P<_;P++){let A=P/_*Math.PI*2,L=c+x*Math.cos(A),O=u+x*Math.sin(A),z=Math.atan2(-Math.cos(A),-Math.sin(A));fi(t.concrete,L,20.5,O,z,.9,23,.9)}}return t}function eS(i,t,e,n){if(!e||!e.length)return null;let s=new Je(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=jb,n!=null&&s.layers.set(n),s}function tg({scene:i,venue:t}){let e=tS(t),n=new Ee(1,1,1),s=[[n,new we({color:"#193668"}),e.bluePad,null],[n,new we({color:"#141924"}),e.backscreen,null],[n,new Se({color:"#f6cf33"}),e.yellow,null],[n,new Se({color:"#f6cf33",transparent:!0,opacity:.34,side:Xe,depthWrite:!1}),e.poleWing,Eo],[n,new we({color:"#8e95a3"}),e.fascia,null],[n,new we({color:"#3d4350"}),e.suiteFrame,Eo],[n,new Se({color:"#7aa8d6",transparent:!0,opacity:.24,depthWrite:!1}),e.suiteGlass,Eo],[n,new Se({color:"#f7d49c",transparent:!0,opacity:.44}),e.suiteGlow,Eo],[n,new we({color:"#525866"}),e.concrete,Eo],[n,new we({color:"#222730"}),e.netPosts,Eo]];for(let[r,o,a,l]of s){let c=eS(r,o,a,l);c&&i.add(c)}return e}var eh=4,nS=()=>{},iS=new Y(0,1,0),ol=new $e;function hs(i,t,e,n,s,r,o,a,l=0){ol.position.set(t,e,n),ol.rotation.set(l,s,0,"YXZ"),ol.scale.set(r,o,a),ol.updateMatrix(),i.push(ol.matrix.clone())}var yd=new Y,_d=new Y,nh=new Y,eg=new Y,ng=new Sn,ig=new Y;function Md(i,t,e,n,s,r,o,a,l){yd.set(t,e,n),_d.set(s,r,o),nh.subVectors(_d,yd);let c=nh.length();c<1e-4||(nh.divideScalar(c),eg.addVectors(yd,_d).multiplyScalar(.5),ng.setFromUnitVectors(iS,nh),ig.set(a,c,l),i.push(new Le().compose(eg,ng,ig)))}function sS(i){let[t,e]=i.dir,n=[e,-t];return n[0]*i.c[0]+n[1]*i.c[1]>=0?n:[-e,t]}function rS(i){let t={vCols:[],clerestory:[],bandY:[],bandO:[],bandL:[],blackDrape:[],rigDark:[],rigGlow:[]},e=i.shell&&i.shell.plan,n=e&&e.r?e.r-1.4:64.6,s=24,r=Math.PI*2*n/s+.18;for(let d=0;d<s;d++){let m=d/s*Math.PI*2,y=Math.PI/s*.82,g=n*Math.cos(m),v=n*Math.sin(m),b=m-y,S=m+y;Md(t.vCols,g,11.2,v,n*Math.cos(b),21.6,n*Math.sin(b),.72,.85),Md(t.vCols,g,11.2,v,n*Math.cos(S),21.6,n*Math.sin(S),.72,.85),hs(t.vCols,g,5.6,v,Math.atan2(-Math.cos(m),-Math.sin(m)),1.05,11.2,.95);let M=(d+.5)/s*Math.PI*2,T=(n+.2)*Math.cos(M),h=(n+.2)*Math.sin(M),x=Math.atan2(-Math.cos(M),-Math.sin(M));hs(t.vCols,T,21.65,h,x,r,1.05,1.15);let _=(n+.7)*Math.cos(M),P=(n+.7)*Math.sin(M);hs(t.clerestory,_,19.95,P,x,r-.2,2.15,.14)}for(let d of i.blocks||[]){let m=d.parts&&d.parts[0];if(!m||!m.bands||!m.bands.length)continue;let y=m.bands[0],[g,v]=sS(m),b=y.d0||0,S=m.c[0]+g*b,M=m.c[1]+v*b,[T,h]=m.slots,x=(h-T+1)*(m.pitch||.52)+.25,_=Math.atan2(-g,-v),P=d.id.startsWith("Y")?t.bandY:d.id.startsWith("O")?t.bandO:t.bandL,A=y.y0-.28;hs(P,S-g*.22,A,M-v*.22,_,x,.26,.18)}let o=7,a=52,l=a/o;for(let d=0;d<o;d++){let m=-a/2+(d+.5)*l,y=d%2===0?0:.18;hs(t.blackDrape,m,9.75,-38.8+y,0,l+.08,19.5,.22)}let c=26.8,u=8.6,p=8,f=2*u*Math.tan(Math.PI/p)+.25;for(let d=0;d<p;d++){let m=(d+.5)/p*Math.PI*2,y=u*Math.cos(m),g=2+u*Math.sin(m),v=Math.atan2(-Math.cos(m),-Math.sin(m));hs(t.rigDark,y,c,g,v,f,.55,.55),hs(t.rigDark,y*.94,c-1.25,2+(g-2)*.94,v,1.45,1.35,.95,.22),hs(t.rigGlow,y,c-.32,g,v,.42,.08,.22);let b=d/p*Math.PI*2,S=u*Math.cos(b),M=2+u*Math.sin(b);Md(t.rigDark,S,c+.25,M,S,31.4,M,.06,.06)}return hs(t.rigDark,0,c,2,0,u*1.95,.38,.38),hs(t.rigDark,0,c,2,Math.PI/2,u*1.95,.38,.38),t}function oS(i,t,e,n){if(!e||!e.length)return null;let s=new Je(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=nS,n!=null&&s.layers.set(n),s}function sg({scene:i,venue:t}){let e=rS(t),n=new Ee(1,1,1),s=[[n,new we({color:"#787f8c"}),e.vCols,eh],[n,new Se({color:"#7fa7cc",transparent:!0,opacity:.22,depthWrite:!1}),e.clerestory,eh],[n,new we({color:"#c9a227"}),e.bandY,null],[n,new we({color:"#c86a2b"}),e.bandO,null],[n,new we({color:"#2f5f9e"}),e.bandL,null],[n,new we({color:"#101319"}),e.blackDrape,null],[n,new we({color:"#1f242e"}),e.rigDark,eh],[n,new Se({color:"#d8e6f8",transparent:!0,opacity:.55}),e.rigGlow,eh]];for(let[r,o,a,l]of s){let c=oS(r,o,a,l);c&&i.add(c)}return e}var Er=4,aS=()=>{},ir=84.39/2,al=new $e;function di(i,t,e,n,s,r,o,a,l=0){al.position.set(t,e,n),al.rotation.set(l,s,0,"YXZ"),al.scale.set(r,o,a),al.updateMatrix(),i.push(al.matrix.clone())}function bd(i,t,e){let n=[];for(let s=0;s<t;s++){let r=-ir+(s+.5)/t*(2*ir);n.push({x:-i,z:r,nx:1,nz:0,len:2*ir/t,straight:"E"})}for(let s=0;s<e;s++){let r=Math.PI-(s+.5)/e*Math.PI;n.push({x:i*Math.cos(r),z:ir+i*Math.sin(r),nx:-Math.cos(r),nz:-Math.sin(r),len:Math.PI*i/e,straight:null})}for(let s=0;s<t;s++){let r=ir-(s+.5)/t*(2*ir);n.push({x:i,z:r,nx:-1,nz:0,len:2*ir/t,straight:"W"})}for(let s=0;s<e;s++){let r=-((s+.5)/e)*Math.PI;n.push({x:i*Math.cos(r),z:-ir+i*Math.sin(r),nx:-Math.cos(r),nz:-Math.sin(r),len:Math.PI*i/e,straight:null})}return n}function lS(i){let t={boardFrame:[],boardFace:[],lightHousing:[],lightGlow:[],vipFrame:[],vipGlass:[],vipGlow:[],fascia:[],ribbon:[]};for(let l of[-1,1]){let c=l*139.2,u=l>0?Math.PI:0,p=22.53,f=8.96,d=29.6+f/2;di(t.boardFrame,0,d,c,u,p+1.2,f+1.2,.9),di(t.boardFace,0,d,c-l*.48,u,p,f,.12);for(let m of[-8.2,8.2])di(t.boardFrame,m,28,c+l*.35,u,.9,3.6,.9),di(t.boardFrame,m,40.3,c+l*.35,u,.65,3.4,.65)}let e=bd(70.5,12,16);for(let l of e){let c=Math.atan2(l.nx,l.nz);di(t.lightHousing,l.x,41.45,l.z,c,Math.min(4.6,l.len*.68),.55,.85,.42),di(t.lightGlow,l.x+l.nx*.38,41.22,l.z+l.nz*.38,c,Math.min(4.2,l.len*.62),.28,.14,.42)}let n=16,s=76,r=s/n;for(let l=0;l<n;l++){let c=-s/2+(l+.5)*r,u=-Math.PI/2;di(t.vipGlass,80.6,10.25,c,u,r-.12,2.35,.12),di(t.vipFrame,80.5,9,c,u,r+.08,.24,.45),di(t.vipFrame,80.5,11.52,c,u,r+.08,.26,.45),di(t.vipFrame,80.45,10.25,-s/2+l*r,u,.18,2.6,.32),di(t.vipGlow,81.05,10.95,c,u,r*.72,.28,.08),di(t.vipFrame,79.1,11.74,c,u,r+.1,.18,2.4)}let o=bd(69.1,14,18);for(let l of o){let c=Math.atan2(l.nx,l.nz);di(t.fascia,l.x,11.68,l.z,c,l.len+.16,.76,.38),l.straight&&di(t.ribbon,l.x+l.nx*.22,11.72,l.z+l.nz*.22,c,l.len+.1,.42,.08)}let a=bd(51.6,12,16);for(let l of a){let c=Math.atan2(l.nx,l.nz);di(t.fascia,l.x,.54,l.z,c,l.len+.14,1.08,.32)}return t}function cS(i,t,e,n){if(!e||!e.length)return null;let s=new Je(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=aS,n!=null&&s.layers.set(n),s}function rg({scene:i,venue:t}){let e=lS(t),n=new Ee(1,1,1),s=[[n,new we({color:"#202530"}),e.boardFrame,Er],[n,new Se({color:"#1c3352"}),e.boardFace,Er],[n,new we({color:"#242933"}),e.lightHousing,Er],[n,new Se({color:"#e8f3ff",transparent:!0,opacity:.85}),e.lightGlow,Er],[n,new we({color:"#434956"}),e.vipFrame,Er],[n,new Se({color:"#7aa6d4",transparent:!0,opacity:.25,depthWrite:!1}),e.vipGlass,Er],[n,new Se({color:"#f6d49b",transparent:!0,opacity:.42}),e.vipGlow,Er],[n,new we({color:"#8a919e"}),e.fascia,null],[n,new Se({color:"#1c4a8a"}),e.ribbon,null]];for(let[r,o,a,l]of s){let c=cS(r,o,a,l);c&&i.add(c)}return e}var $n=4,uS=()=>{},ll=new $e;function rn(i,t,e,n,s,r,o,a,l=0){ll.position.set(t,e,n),ll.rotation.set(l,s,0,"YXZ"),ll.scale.set(r,o,a),ll.updateMatrix(),i.push(ll.matrix.clone())}function Sd(i,t,e,n){if(!e||!e.length)return null;let s=new Je(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=uS,n!=null&&s.layers.set(n),s}function hS(){let i={bezel:[],ribbon:[],cedar:[],vipFrame:[],vipGlass:[],vipGlow:[],lightGlow:[]};for(let t of[-1,1]){let e=t>0?-Math.PI/2:Math.PI/2;rn(i.bezel,t*27.42,5.05,0,e,70,.56,.16),rn(i.ribbon,t*27.32,5.05,0,e,69.6,.34,.06),rn(i.bezel,t*41.88,14.96,3,e,66,.56,.16),rn(i.ribbon,t*41.78,14.96,3,e,65.6,.34,.06);let n=t>0?Math.PI:0;t>0&&(rn(i.bezel,0,10.58,38.38,Math.PI,54,.56,.16),rn(i.ribbon,0,10.58,38.28,Math.PI,53.6,.34,.06));let s=10,r=56,o=r/s;for(let a=0;a<s;a++){let l=2-r/2+(a+.5)*o;rn(i.vipGlass,t*41.45,13.65,l,e,o-.14,1.85,.1),rn(i.vipFrame,t*41.35,12.68,l,e,o+.06,.2,.38),rn(i.vipFrame,t*41.35,14.62,l,e,o+.06,.2,.38),rn(i.vipFrame,t*41.32,13.65,2-r/2+a*o,e,.16,2,.28),rn(i.vipGlow,t*41.85,14.15,l,e,o*.68,.24,.08)}for(let a=-52;a<=52;a+=4)rn(i.cedar,t*56.3,25.5,a,e,.42,4.2,.35);for(let a=-48;a<=48;a+=4)rn(i.cedar,a,25.5,t*61.3,n,.42,4.2,.35)}for(let t of[-15,15]){rn(i.bezel,t,22.95,2,0,1,.34,62);for(let e=-26;e<=30;e+=8)rn(i.bezel,t,22.6,e,0,1.35,.24,.72),rn(i.lightGlow,t,22.45,e,0,1.1,.1,.46)}for(let t of[-22,26])rn(i.bezel,0,23,t,0,31,.32,.85);return i}function og({scene:i}){let t=hS(),e=new Ee(1,1,1),n=[[e,new we({color:"#181b22"}),t.bezel,$n],[e,new Se({color:"#2563a8"}),t.ribbon,null],[e,new we({color:"#8c6744"}),t.cedar,$n],[e,new we({color:"#3b414e"}),t.vipFrame,$n],[e,new Se({color:"#7aa6d4",transparent:!0,opacity:.24,depthWrite:!1}),t.vipGlass,$n],[e,new Se({color:"#f6d49b",transparent:!0,opacity:.42}),t.vipGlow,$n],[e,new Se({color:"#eef6ff",transparent:!0,opacity:.82}),t.lightGlow,$n]];for(let[s,r,o,a]of n){let l=Sd(s,r,o,a);l&&i.add(l)}return t}function fS(){let i={catwalk:[],lightGlow:[],concrete:[],boardFrame:[],boardFace:[],vipGlass:[],vipGlow:[]},t=[{r:7.2,y:25.35,n:16,w:.45,h:.35,glow:!0,glowOp:"oculus"},{r:18.5,y:23.65,n:24,w:.85,h:.42,glow:!0,glowOp:"lamp"},{r:33.5,y:21.35,n:32,w:.85,h:.42,glow:!0,glowOp:"lamp"}];for(let n of t){let s=Math.PI*2*n.r/n.n+.12;for(let r=0;r<n.n;r++){let o=(r+.5)/n.n*Math.PI*2,a=n.r*Math.cos(o),l=n.r*Math.sin(o),c=Math.atan2(-Math.cos(o),-Math.sin(o));rn(i.catwalk,a,n.y,l,c,s,n.h,n.w),(n.glowOp==="oculus"||r%2===0)&&rn(i.lightGlow,a,n.y-n.h*.62,l,c,s*.68,.12,.36)}}let e=24;for(let n=0;n<e;n++){let s=n/e*Math.PI*2,r=52.1*Math.cos(s),o=52.1*Math.sin(s),a=Math.atan2(-Math.cos(s),-Math.sin(s));rn(i.concrete,r,13.5,o,a,.85,11.4,.95)}for(let n of[-1,1]){let s=n>0?Math.PI:0;rn(i.boardFrame,0,14.5,n*50.4,s,12.8,4.4,.65),rn(i.boardFace,0,14.5,n*50.04,s,12,3.8,.1)}for(let n of[-14.5,-10,10,14.5])rn(i.vipGlass,n,10.2,50.3,Math.PI,4.1,2,.1),rn(i.boardFrame,n,9.15,50.25,Math.PI,4.4,.22,.36),rn(i.boardFrame,n,11.25,50.25,Math.PI,4.4,.22,.36),rn(i.vipGlow,n,10.65,50.7,Math.PI,3,.24,.08);return i}function ag({scene:i}){let t=fS(),e=new Ee(1,1,1),n=[[e,new we({color:"#2b303a"}),t.catwalk,$n],[e,new Se({color:"#e6f2ff",transparent:!0,opacity:.78}),t.lightGlow,$n],[e,new we({color:"#6a717e"}),t.concrete,$n],[e,new we({color:"#232833"}),t.boardFrame,$n],[e,new Se({color:"#1c3352"}),t.boardFace,$n],[e,new Se({color:"#7aa6d4",transparent:!0,opacity:.24,depthWrite:!1}),t.vipGlass,$n],[e,new Se({color:"#f6d49b",transparent:!0,opacity:.42}),t.vipGlow,$n]];for(let[s,r,o,a]of n){let l=Sd(s,r,o,a);l&&i.add(l)}return t}function dS(){let i={steel:[],lightGlow:[],cedar:[],doorDark:[],doorGlow:[],blackDrape:[]};for(let r of[-36,-18,0,18,36])rn(i.lightGlow,r,19.82,34,0,.36,.12,130);for(let r of[-1,1])for(let o=-87.5;o<=87.5;o+=17.5)rn(i.steel,r*47.58,10,o,0,.48,20,1.05);for(let r of[-35,0,35])rn(i.steel,0,13.02,r,0,95.4,.42,.55);let t=[-55,-17,18,55,92];for(let r of t){let o=-Math.PI/2;rn(i.doorDark,47.62,1.35,r,o,5.2,2.7,.24),rn(i.cedar,47.42,3.05,r,o,6.4,.72,.36),rn(i.cedar,47.42,1.35,r-2.9,o,.56,2.7,.36),rn(i.cedar,47.42,1.35,r+2.9,o,.56,2.7,.36),rn(i.doorGlow,47.38,2.76,r,o,4.6,.12,.12)}let e=9,n=92,s=n/e;for(let r=0;r<e;r++){let o=-n/2+(r+.5)*s;rn(i.blackDrape,o,6.5,-31.5+(r%2===0?0:.18),0,s+.08,13,.22)}return i}function lg({scene:i}){let t=dS(),e=new Ee(1,1,1),n=[[e,new we({color:"#3a404c"}),t.steel,$n],[e,new Se({color:"#ebf4ff",transparent:!0,opacity:.72}),t.lightGlow,$n],[e,new we({color:"#9c744c"}),t.cedar,$n],[e,new Se({color:"#0b0d12"}),t.doorDark,$n],[e,new Se({color:"#f6d79c",transparent:!0,opacity:.65}),t.doorGlow,$n],[e,new we({color:"#11141b"}),t.blackDrape,null]];for(let[s,r,o,a]of n){let l=Sd(s,r,o,a);l&&i.add(l)}return t}var cg=()=>{};function cl(i,t,e,n=0){if(!e.length)return null;let s=new Je(i,t,e.length);s.raycast=cg;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function wd(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new Je(i,t,s);r.raycast=cg;let o=new Kt,a=0;for(let[l,c]of e){o.set(l);for(let u of c)r.setMatrixAt(a,u),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function pS(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var mS=[1.15,1.55],Is=1440;function gS({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(y,g,v,b,S,M)=>M;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(y=>y.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let u=r.size?e.filter(y=>!r.has(y.block)):e,p=u.length,f=Math.PI*2,d=y=>Math.min(Is-1,Math.floor((y+Math.PI)/f*Is)),m=o.map(([y,g,v])=>{let b=new Uint16Array(p),S=new Uint32Array(Is+1),M=new Uint32Array(p);for(let h=0;h<p;h++)S[(b[h]=d(Math.atan2(u[h].x-y,u[h].z-v)))+1]++;for(let h=0;h<Is;h++)S[h+1]+=S[h];let T=S.slice();for(let h=0;h<p;h++)M[T[b[h]]++]=h;return{x:y,y:g,z:v,start:S,order:M}});return(y,g,v,b,S,M,T,h=1.2)=>{let x=Math.cos(v),_=-Math.sin(v),P=Math.sin(v),A=Math.cos(v),L=T-h,O=b+.02,z=S+.02,E=M;for(let k of m){let G=(k.x-y)*x+(k.z-g)*_,K=(k.x-y)*P+(k.z-g)*A,vt=Math.atan2(y-k.x,g-k.z),tt=0,F=0;for(let bt of[-O,O])for(let $ of[-z,z]){let lt=Math.atan2(y+x*bt+P*$-k.x,g+_*bt+A*$-k.z)-vt;lt>Math.PI?lt-=f:lt<-Math.PI&&(lt+=f),lt<tt&&(tt=lt),lt>F&&(F=lt)}let I=Math.floor((vt+tt+Math.PI)/f*Is),yt=Math.floor((vt+F+Math.PI)/f*Is);for(let bt=I;bt<=yt;bt++){let $=(bt%Is+Is)%Is;for(let lt=k.start[$];lt<k.start[$+1];lt++){let ht=u[k.order[lt]],Gt=(ht.x-y)*x+(ht.z-g)*_-G,q=(ht.x-y)*P+(ht.z-g)*A-K,Ht=0,se=1;if(Math.abs(Gt)>1e-9){let Bt=(-O-G)/Gt,le=(O-G)/Gt;Ht=Math.max(Ht,Math.min(Bt,le)),se=Math.min(se,Math.max(Bt,le))}else if(Math.abs(G)>O)continue;if(Math.abs(q)>1e-9){let Bt=(-z-K)/q,le=(z-K)/q;Ht=Math.max(Ht,Math.min(Bt,le)),se=Math.min(se,Math.max(Bt,le))}else if(Math.abs(K)>z)continue;if(!(Ht>se))for(let Bt of mS){let le=ht.y+Bt-k.y,$t=k.y+le*Ht,Ot=k.y+le*se;if(!(Math.min($t,Ot)>T)){for(;Math.max($t,Ot)>=E;)if(E+=.5,E>L)return null}}}}}return E}}function vS({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let a=(D,U)=>D*65536+U,l=new Map,c=new Map,u=0,p=1/0,f=1/0,d=-1/0,m=!1,y=new Set,g=new Set;for(let D=0;D<e.length;D++){let U=e[D],X=a(Math.floor(U.x/2),Math.floor(U.z/2)),dt=l.get(X);if(dt||(dt=[],l.set(X,dt)),dt.push(U),U.kind==="floor"){m=!0,U.z<f&&(f=U.z),U.z>d&&(d=U.z),y.add(Math.round(U.x*10)/10),g.add(Math.round(U.z*10)/10);continue}U.y>u&&(u=U.y),U.y<p&&(p=U.y);let Z=`${U.block}|${U.yaw.toFixed(2)}`,it=c.get(Z);it||(it=new Map,c.set(Z,it));let gt=it.get(U.row);if(!gt){let j=U.yaw,Q=Math.cos(j),_t=-Math.sin(j);gt={rowNum:U.row,y:U.y,yaw:j,ax:Q,az:_t,nx:Math.sin(j),nz:Math.cos(j),ts:[],sx:0,sz:0,n:0},it.set(U.row,gt)}let Nt=U.x*gt.ax+U.z*gt.az;gt.ts.push(Nt),gt.sx+=U.x,gt.sz+=U.z,gt.n++}function v(D,U,X,dt,Z,it,gt){let Nt=Math.cos(X),j=-Math.sin(X),Q=Math.sin(X),_t=Math.cos(X),et=Math.hypot(dt,Z)+.35,It=Math.floor((D-et)/2),rt=Math.floor((D+et)/2),nt=Math.floor((U-et)/2),Ct=Math.floor((U+et)/2);for(let Mt=It;Mt<=rt;Mt++)for(let ut=nt;ut<=Ct;ut++){let pt=l.get(a(Mt,ut));if(pt)for(let Xt=0;Xt<pt.length;Xt++){let Jt=pt[Xt];if(Jt.y+2.1<=it||Jt.y>=gt)continue;let Zt=Jt.x-D,Yt=Jt.z-U,ee=Zt*Nt+Yt*j,pe=Zt*Q+Yt*_t;if(Math.abs(ee)<dt+.23&&Math.abs(pe)<Z+.22)return!1}}return!0}let b=gS({venue:i,prod:t,seats:e,zStage:n});function S(D){let U=D.px+D.ax*(D.t1-D.mid+.23),X=D.pz+D.az*(D.t1-D.mid+.23),dt=U+D.ax*.6,Z=X+D.az*.6,it=Math.floor((dt-1.6)/2),gt=Math.floor((dt+1.6)/2),Nt=Math.floor((Z-1.6)/2),j=Math.floor((Z+1.6)/2),Q=.85;for(let _t=it;_t<=gt;_t++)for(let et=Nt;et<=j;et++){let It=l.get(a(_t,et));if(It)for(let rt=0;rt<It.length;rt++){let nt=It[rt];if(Math.abs(nt.y-D.y)>.8)continue;let Ct=nt.x-U,Mt=nt.z-X,ut=Ct*D.ax+Mt*D.az,pt=Ct*D.nx+Mt*D.nz;if(ut>.05&&Math.abs(pt)<.65){let Xt=ut-.23;Xt<Q&&(Q=Xt)}}}return{eX:U,eZ:X,gap:Math.max(0,Q)}}let M=[];for(let D of c.values()){let U=[];for(let X of D.values()){X.ts.sort((Q,_t)=>Q-_t);let dt=X.ts[0],Z=X.ts[X.ts.length-1],it=X.sx/X.n,gt=X.sz/X.n,Nt=it*X.ax+gt*X.az,j=(dt+Z)/2;U.push({rowNum:X.rowNum,y:X.y,yaw:X.yaw,ax:X.ax,az:X.az,nx:X.nx,nz:X.nz,ts:X.ts,t0:dt,t1:Z,tc:Nt,mid:j,width:Z-dt,px:it+X.ax*(j-Nt),pz:gt+X.az*(j-Nt)})}if(U.sort((X,dt)=>X.y-dt.y),U.length){let X=1/0,dt=-1/0;for(let Z of U)Z.t0<X&&(X=Z.t0),Z.t1>dt&&(dt=Z.t1);M.push({rows:U,partT0:X,partT1:dt,partMid:(X+dt)/2,partW:dt-X})}}let T=new $e;T.rotation.order="YXZ";let h=(D,U,X,dt,Z,it,gt,Nt,j=0)=>{T.position.set(U,X,dt),T.rotation.set(j,Z,0),T.scale.set(it,gt,Nt),T.updateMatrix(),D.push(T.matrix.clone())},x=[],_=[],P=[],A=[],L=[],O=[],z=[],E=[],k=[],G=[],K=[],vt=[],tt=[],F=[],I=[],yt=[],bt=[],$=[],lt=[],ht=[],Gt=[],q=[],Ht=[],se=[],Bt=[],le=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},$t=le.roof||{y0:25,k:0},Ot=(D,U)=>So(i,D,U),Vt=!!$t.open,ce=$t.y0?$t.y0-3:u+14,fe=Math.min(ce,u+13),te=u<8?0:u*.65,re=0,kt=le.canopy||{depth:28,outerY:fe,innerY:fe},de=2.2,qt=D=>{let U=D.rows[D.rows.length-1];return!M.some(X=>{let dt=X.rows[X.rows.length-1];if(dt.y<=U.y||dt.nx*U.nx+dt.nz*U.nz<.9)return!1;let Z=dt.px-U.px,it=dt.pz-U.pz,gt=-(Z*U.nx+it*U.nz),Nt=Math.abs(Z*U.ax+it*U.az);return gt>1&&gt<40&&Nt<D.partW/2})},Me=[],J=i.railStyle==="bars4",_e=i.id==="taipei-dome"&&!!i.frames;!_e&&!r&&(r=$u(e));function ye(D,U,X,dt,Z,it,gt){if(J){if(gt>=8){if(it<.4||!v(D,U,X,it/2-.02,.12,gt,gt+.72))return;h(_,D,gt+.085,U,X,it,.17,.2);for(let _t=0;_t<4;_t++){let et=gt+.25+_t*.44/3;h(A,D,et,U,X,it,_t===3?.048:.026,_t===3?.048:.026)}let Q=Math.max(2,Math.round(it/1.8)+1);for(let _t=0;_t<Q;_t++){let et=-it/2+.08+(it-.16)*_t/Math.max(1,Q-1);h(L,D+dt*et,gt+.43,U+Z*et,X,.04,.54,.04)}return}if(it<.4||!v(D,U,X,it/2-.02,.12,gt,gt+.65))return;h(x,D,gt+.225,U,X,it,.45,.24),h(A,D,gt+.58,U,X,it,.045,.045);let j=Math.max(2,Math.round(it/2.2)+1);for(let Q=0;Q<j;Q++){let _t=-it/2+.08+(it-.16)*Q/Math.max(1,j-1);h(L,D+dt*_t,gt+.515,U+Z*_t,X,.036,.14,.036)}return}if(it<.4||!v(D,U,X,it/2-.02,.12,gt,gt+.55))return;h(P,D,gt+.23,U,X,it,.46,.03),h(A,D,gt+.47,U,X,it,.05,.05);let Nt=Math.max(2,Math.round(it/2.2)+1);for(let j=0;j<Nt;j++){let Q=-it/2+.08+(it-.16)*j/Math.max(1,Nt-1);h(L,D+dt*Q,gt+.235,U+Z*Q,X,.045,.47,.045)}}function ne(D,U,X,dt,Z,it,gt,Nt=!0){return _e?Z<.34||!v(D,X,dt.yaw,Z/2,.44,U-it-.1,U+.35)?!1:(h(K,D+dt.nx*.2,U-it*.55,X+dt.nz*.2,dt.yaw,Z,.22,.44),h(K,D-dt.nx*.2,U-it*.12,X-dt.nz*.2,dt.yaw,Z,.22,.44),gt&&(h(vt,D+dt.nx*.41,U-it*.44,X+dt.nz*.41,dt.yaw,Z-.06,.03,.04),h(vt,D+dt.nx*.01,U-it*.01,X+dt.nz*.01,dt.yaw,Z-.06,.03,.04)),!0):Z<.34||!v(D,X,dt.yaw,Z/2,.38,U-it-.1,U+.35)?!1:(Nt&&(Nt=v(D+dt.nx*.55,X+dt.nz*.55,dt.yaw,Z/2,.18,U-it-.1,U)),h(K,D,U-.045,X,dt.yaw,Z,.12,.77),Nt&&h(K,D+dt.nx*.55,U-it*.75-.03,X+dt.nz*.55,dt.yaw,Z,it*.5+.06,.36),gt&&(h(vt,D+dt.nx*.37,U+.005,X+dt.nz*.37,dt.yaw,Z-.06,.03,.04),Nt&&h(vt,D+dt.nx*.72,U-it*.5-.01,X+dt.nz*.72,dt.yaw,Z-.06,.03,.04)),!0)}let zt=(D,U,X)=>({x:D.px+D.ax*(X-D.mid),z:D.pz+D.az*(X-D.mid)}),wt=(D,U,X,dt,Z,it)=>{let gt=[0];for(let Nt=.5;Nt<=it-1.2;Nt+=.5)gt.push(Nt);for(let Nt of gt)if(v(D,U,X,dt,Z,Nt+.08,it))return Nt;return null},Wt=i.floor||{w:54,d:76},jt=!_e&&!Vt&&p>=5&&p<=7?Wt.w/2+Wt.d/2-(Wt.chamfer||0):null,N=[];for(let D=0;D<=4;D++)for(let U=0;U<=4;U++)N.push([D*.25,U*.25]);N.sort((D,U)=>D[0]+D[1]-U[0]-U[1]||Math.max(...D)-Math.max(...U));function w(D,U,X,dt,Z){for(let[it,gt]of N){let Nt=dt-it-gt;if(Nt<.4)continue;let j=(it-gt)/2,Q=U+D.ax*j,_t=X+D.az*j;if(Z(Q,_t,Nt))return{x:Q,z:_t,w:Nt}}return null}function H(D,U,X,dt,Z,it,gt=0,Nt=0,j=0){let _t=w(D,U,X,dt,(pt,Xt,Jt)=>v(pt+D.nx*.5,Xt+D.nz*.5,D.yaw,Jt/2-.02,.14,Z-.2,Z+1));if(!_t)return null;let{x:et,z:It,w:rt}=_t,nt=et+D.nx*.5,Ct=It+D.nz*.5,Mt=rt/2,ut=null;if(Z<=6.5&&v(nt,Ct,D.yaw,Mt-.02,.2,.2,Z-.1))h(x,nt,(Z+.44)/2,Ct,D.yaw,rt,Z+.44,.28),v(nt,Ct,D.yaw,Mt-.02,.18,Z+.1,Z+.55)&&h(_,nt,Z+.29,Ct,D.yaw,rt,.32,.34);else{let pt=nt-D.nx*1.25,Xt=Ct-D.nz*1.25,Jt=(Yt,ee)=>v(nt,Ct,D.yaw,Mt-.02,.14,ee,Z+1)&&v(pt,Xt,D.yaw,Mt-.02,1.35,ee,Z+.45)?Yt:0,Zt=Z>6.5&&Jt(2.2,Z-1.75)||Z>4&&Jt(1.5,Z-1.05)||.65;if(h(_,nt,Z+.45-Zt/2,Ct,D.yaw,rt,Zt,.24),Z>=4&&Nt!==null&&j!==null){let Yt=it?.26:.14,ee=et+D.nx*Yt,pe=It+D.nz*Yt,Te=Z-.35;ut=wt(ee,pe,D.yaw,Mt-.05+gt,.24,Te),ut!==null&&(ut=Math.max(ut,Nt,j)),ut!==null&&(ut=b(ee,pe,D.yaw,Mt,.22,ut,Te)),ut!==null&&Te-ut>=1.2?h(O,ee,ut+(Te-ut)/2,pe,D.yaw,rt,Te-ut,.44):ut=null}}return ye(nt,Ct,D.yaw,D.ax,D.az,rt,Z+.45),Me.push({x:nt,z:Ct,nx:D.nx,nz:D.nz,hw:Mt}),ut}function at(D,U,X,dt,Z,it,gt,Nt){for(let j=it;j-Z>=.2;j-=Math.max(.3,(it-Z)*.25)){let Q=(Z+j)/2,_t=(j-Z)/2,et=gt-Nt,It=w(D,U-D.nx*Q,X-D.nz*Q,dt,(rt,nt,Ct)=>v(rt,nt,D.yaw,Ct/2-.06,Math.max(.05,_t-.12),et+.05,gt+.25));if(It)return b(It.x,It.z,D.yaw,It.w/2,_t,et,gt,0)!==et?!1:(h(k,It.x,gt-Nt/2,It.z,D.yaw,It.w,Nt,_t*2),!0)}return!1}function ft(D,U,X,dt,Z){let it=1/0,gt=0,Nt=9,j=Math.hypot(dt/2,Nt/2),Q=U-D.nx*Nt/2,_t=X-D.nz*Nt/2;for(let et=Math.floor((Q-j)/2);et<=Math.floor((Q+j)/2);et++)for(let It=Math.floor((_t-j)/2);It<=Math.floor((_t+j)/2);It++){let rt=l.get(a(et,It));if(rt)for(let nt=0;nt<rt.length;nt++){let Ct=rt[nt];if(Ct.y<Z-.6||Ct.y>Z+7)continue;let Mt=Ct.x-U,ut=Ct.z-X,pt=-(Mt*D.nx+ut*D.nz);pt>.7&&pt<it&&Math.abs(Mt*D.ax+ut*D.az)<dt/2&&(it=pt,gt=Ct.y)}}return it<Nt?{g:it,y:gt}:null}function Lt(D,U,X,dt,Z,it=0){let gt=Math.max(0,Z+1.4-(Vt?4.5:6)),Nt=.8,j=ft(D,U,X,dt,Z),Q=j&&j.y>Z-.1?Math.max(Z+.15,j.y+.44):1/0,_t=(It,rt,nt)=>{for(let Ct of[1.4,.9,.45,.15]){let Mt=Math.min(Z+Ct,Q),ut=gt;for(;ut<Mt-.6&&!(v(It,rt,D.yaw,nt/2-.04,.25,ut+.08,Mt+.2)&&(!it||v(It,rt,D.yaw,nt/2+it,.25,ut+.08,Z-1)));)ut+=.5;if(!(ut>=Mt-.6)&&(ut=b(It,rt,D.yaw,nt/2,.23,ut,Mt,.6),ut!==null))return h(G,It,(Mt+ut)/2,rt,D.yaw,nt,Mt-ut,.46),!0}return!1},et=!!w(D,U-D.nx*Nt,X-D.nz*Nt,dt,_t);return j?j.g>1.1&&at(D,U,X,dt,.55,j.g-.38,Z+.05,.8):Z<u-1&&!at(D,U,X,dt,.55,3.3,Z+.05,Z+.05)&&at(D,U,X,dt,.55,3.3,Z+.05,.8),et}let Ft=(D,U,X,dt)=>{let Z=Math.max(1,Math.round((X-U)/7.5)),it=(X-U)/Z;for(let gt=0;gt<Z;gt++){let[Nt,j]=r.at(D,U+(gt+.5)*it);dt(Nt,j,it,gt,Z)}return Z},xt=(D,U)=>D.open[U],Et=(D,U)=>U>0&&Math.abs((D[U].px-D[U-1].px)*D[U].nx+(D[U].pz-D[U-1].pz)*D[U].nz)<=1.35;function Dt(D){let U=D[0],X=D[D.length-1],dt=rt=>D[rt-1].v-D[rt].v,Z=(rt,nt)=>nt?rt.hi-.35:rt.lo+.35,it=(rt,nt,Ct)=>Ct?rt-nt:nt-rt,gt=[U.t0,U.t1],Nt=[0,0];for(let rt of[0,1]){let nt=!1;for(let Ct=1;Ct<=Math.min(3,D.length-1);Ct++){nt=nt||dt(Ct)>1.35;let Mt=rt?D[Ct].t1:D[Ct].t0;if(!nt||U.link[rt]||it(Mt,gt[rt],rt)<2.5)continue;let ut=Math.min(Mt,gt[rt]),pt=Math.max(Mt,gt[rt]),Xt=U.v-D[Ct].v,Jt=!0;Ft(U,ut,pt,(Zt,Yt,ee)=>{let pe=Xt/2-.1;Jt=Jt&&v(Zt-U.nx*pe,Yt-U.nz*pe,U.yaw,ee/2-.3,Xt/2-.3,U.y-1.5,U.y+.4)}),Jt&&(Ft(U,ut,pt,(Zt,Yt,ee)=>at(U,Zt,Yt,ee+.04,-.4,Xt-.35,U.y+.01,U.grounded?U.y:1.6)),gt[rt]=Mt,Nt[rt]=Ct);break}}if(jt)for(let rt of[0,1]){let nt=rt?U.t1:U.t0,Ct=rt?-.25:.25,Mt=Yt=>{let[ee,pe]=r.at(U,Yt,.5);return Math.abs(ee)+Math.abs(pe)>jt+.1};if(Nt[rt]){for(;it(gt[rt],nt,rt)>.3&&Mt(gt[rt]-Ct);)gt[rt]+=Ct;continue}let ut=nt;for(;Math.abs(ut-nt)<1.6&&!Mt(ut);)ut-=Ct;if(ut===nt||!Mt(ut))continue;let pt=Math.min(ut,nt)+(rt?.44:-.21),Xt=Math.max(ut,nt)+(rt?.21:-.44),[Jt,Zt]=r.at(U,(pt+Xt)/2);Xt-pt>.3&&at(U,Jt,Zt,Xt-pt,-.4,3,U.y-.02,.8),gt[rt]=ut}let j=gt[0]-.21,Q=gt[1]+.21,_t=[],et=Ft(U,j,Q,(rt,nt,Ct)=>_t.push(H(U,rt,nt,Ct,U.y,U.grounded))),It=_t.filter(rt=>rt!==null);U.part.wallBot=U.y<4||!It.length?null:Math.max(...It);for(let rt=0;rt<=et;rt++){if(rt===et&&U.link[1]&&U.link[1].dist<4)continue;let nt=[_t[rt-1],_t[rt]].filter(Xt=>Xt!=null);if(!nt.length)continue;let[Ct,Mt]=r.at(U,j+(Q-j)*rt/et,U.grounded?.32:.22),ut=U.y-.35,pt=b(Ct,Mt,U.yaw,.26,.25,Math.max(...nt),ut);pt!==null&&ut-pt>=1.2&&v(Ct,Mt,U.yaw,.28,.28,pt+.08,ut)&&h(z,Ct,pt+(ut-pt)/2,Mt,U.yaw,.52,ut-pt,.5)}for(let rt=1;rt<D.length;rt++){let nt=D[rt],Ct=D[rt-1],Mt=dt(rt);if(Mt>1.35){let ut=Math.min(Ct.lo,nt.lo),pt=Math.max(Ct.hi,nt.hi);Ft(Ct,ut,pt,(Xt,Jt,Zt)=>at(Ct,Xt,Jt,Zt+.04,.5,Mt-.33,Ct.y+.01,Ct.grounded?Ct.y:1.6)),Ft(nt,nt.t0-.21,nt.t1+.21,(Xt,Jt,Zt)=>{let Yt=w(nt,Xt,Jt,Zt,(Ae,on,hn)=>v(Ae+nt.nx*.5,on+nt.nz*.5,nt.yaw,hn/2-.04,.14,nt.y-.65,nt.y+.95));if(!Yt)return;let ee=Yt.x+nt.nx*.5,pe=Yt.z+nt.nz*.5,Te=Math.min(nt.y-.36,Ct.y);h(_,ee,(nt.y+.46+Te)/2,pe,nt.yaw,Yt.w,nt.y+.46-Te,.22),ye(ee,pe,nt.yaw,nt.ax,nt.az,Yt.w,nt.y+.45)})}for(let ut of[0,1]){let pt=ut?nt.t1:nt.t0,Xt=Z(Ct,ut),Jt=it(pt,Xt,ut),Zt=ut?1:-1;if(Jt<=.35||Ct.link[ut]||Mt>1.35)continue;if(Jt<=1.3&&xt(nt,ut)&&xt(Ct,ut)){let[Te,Ae]=r.at(Ct,Xt+Zt*.42,.42),[on,hn]=r.at(nt,pt+Zt*.42,.42),Ke=Math.hypot(on-Te,hn-Ae),Rn=Zt*(Ae-hn)/Ke,Jn=Zt*(on-Te)/Ke,R=Math.atan2(Rn,Jn),st=(Te+on)/2,mt=(Ae+hn)/2,St=nt.y+.45,Tt=wt(st,mt,R,Ke/2-.1,.1,St),oe=Tt===null?nt.y-.65:Math.max(Tt,Ct.bottom);if(v(st,mt,R,Ke/2-.12,.08,oe+.08,St+.5)){h(x,st,(St+oe)/2,mt,R,Ke+.12,St-oe,.2),ye(st,mt,R,Math.cos(R),-Math.sin(R),Ke,St);let[ge,ae]=[st-Rn*.28,mt-Jn*.28],he=Math.max(.4,Ct.y-oe);v(ge,ae,R,Ke/2-.25,.05,Ct.y-he,Ct.y)&&h(k,ge,Ct.y-.01-he/2,ae,R,Ke,he,.44)}continue}let Yt=ut?Xt+.21:pt-.21,ee=ut?pt+.21:Xt-.21;if(ee-Yt<.4)continue;Ft(nt,Yt,ee,(Te,Ae,on)=>H(nt,Te,Ae,on,nt.y,nt.grounded));let pe=rt-1;for(;pe>=0&&it(pt,Z(D[pe],ut),ut)>.6;)pe--;if(!(pe<0&&!Nt[ut])&&pe>=0){let Te=D[pe],Ae=Te.v-nt.v;Ae>1.35&&Ft(Te,Yt,ee,(on,hn,Ke)=>at(Te,on,hn,Ke,.5,Ae-.33,Te.y+.01,Te.grounded?Te.y:1.6))}}}for(let rt of[0,1]){let nt=rt?1:-1,Ct=null;for(let Mt=0;Mt<D.length;Mt++){let ut=D[Mt];if(!xt(ut,rt)){Ct=null;continue}let pt=Mt+1<D.length&&dt(Mt+1)<=1.35?Math.max(.48,dt(Mt+1)-.42):.56,Xt=rt?ut.hi+.09:ut.lo-.09,Jt=(.46-pt)/2,Zt=(.46+pt)/2,[Yt,ee]=r.at(ut,Xt,Jt),pe=wt(Yt,ee,ut.yaw,.17,Zt-.02,ut.y+.2),Te=pe===null?ut.y-1:Math.max(pe,ut.bottom),Ae=Ke=>b(Yt,ee,ut.yaw,.17,Zt,Te,ut.y+Ke,0)===Te,on=Ae(.25)?.25:Ae(.01)?.01:-9,hn=ut.y+on-Te;if(hn<.3||!v(Yt,ee,ut.yaw,.17,Zt-.02,Te+.08,ut.y+.45)){Ct=null;continue}if(h(E,Yt,Te+hn/2,ee,ut.yaw,.34,hn,Zt*2),Ct&&Math.abs(Ct.t-Xt)<.3&&Ct.i===Mt-1&&dt(Mt)<=1.35){let Ke=dt(Mt),Rn=ut.y-Ct.r.y,[Jn,R]=r.at(ut,Xt,Ke/2);if(v(Jn,R,ut.yaw,.03,Ke/2,ut.y-Rn+.7,ut.y+.95)&&(h(A,Jn,ut.y-Rn/2+.88,R,ut.yaw,.045,.045,Math.hypot(Ke,Rn)+.05,Math.atan2(Rn,Ke)),Mt%2===0)){let[st,mt]=r.at(ut,Xt);h(L,st,ut.y+.56,mt,ut.yaw,.04,.64,.04)}}Ct={t:Xt,i:Mt,r:ut}}for(let Mt=1;Mt<D.length;Mt++){let ut=D[Mt-1];if(it(Z(ut,rt),Z(D[Mt],rt),rt)<2||ut.link[rt])continue;let Xt=Z(ut,rt),Jt=Z(D[Mt],rt);Ft(ut,Math.min(Xt,Jt)+(rt?.4:-.35),Math.max(Xt,Jt)+(rt?.35:-.4),(Zt,Yt,ee)=>Lt(ut,Zt,Yt,ee,ut.y))}}Ft(X,X.lo-.15,X.hi+.15,(rt,nt,Ct)=>Lt(X,rt,nt,Ct,X.y))}for(let D=0;D<M.length;D++){let U=M[D],{rows:X,partT0:dt,partT1:Z,partMid:it,partW:gt}=U,Nt=X[0],j=X[X.length-1],Q=gt+.42,_t=_e?null:r.parts[D].rows;if(!_e)r.parts[D].inside||Dt(_t);else for(let rt=0;rt<X.length-1;rt++){let nt=X[rt],Ct=X[rt+1],Mt=-((Ct.px-nt.px)*nt.nx+(Ct.pz-nt.pz)*nt.nz);if(Mt<=1.35)continue;let ut=zt(nt,it,it),pt=zt(Ct,it,it),Xt=Mt-.65;if(Xt>.3){let Yt=Math.max(1,Math.round((gt+.6)/7.5)),ee=(gt+.6)/Yt,pe=(ut.x+pt.x)/2,Te=(ut.z+pt.z)/2;for(let Ae=0;Ae<Yt;Ae++){let on=-(gt+.6)/2+(Ae+.5)*ee,hn=pe+nt.ax*on,Ke=Te+nt.az*on;if(v(hn,Ke,nt.yaw,ee/2-.04,Xt/2,nt.y-1.55,nt.y+.3)&&h(k,hn,nt.y+.02-.8,Ke,nt.yaw,ee,1.6,Xt),rt<=2){let Rn=-((nt.px-Nt.px)*nt.nx+(nt.pz-Nt.pz)*nt.nz)+.8;if(Rn>.7){let Jn=zt(Nt,it,Nt.t0-.21+(Ae+.5)*ee),R=Jn.x-Nt.nx*(Rn/2-.35),st=Jn.z-Nt.nz*(Rn/2-.35);v(R,st,Nt.yaw,ee/2-.08,Rn/2,Nt.y-1.55,Nt.y+.4)&&h(k,R,Nt.y+.02-.8,st,Nt.yaw,ee,1.6,Rn)}}}}let Jt=Math.max(1,Math.round((Ct.width+.42)/7.5)),Zt=(Ct.width+.42)/Jt;for(let Yt=0;Yt<Jt;Yt++){let ee=-(Ct.width+.42)/2+(Yt+.5)*Zt,pe=Ct.px+Ct.ax*ee+Ct.nx*.5,Te=Ct.pz+Ct.az*ee+Ct.nz*.5;v(pe,Te,Ct.yaw,Zt/2-.04,.14,Ct.y-.65,Ct.y+.5)&&h(_,pe,Ct.y+.05,Te,Ct.yaw,Zt,.82,.22),ye(pe,Te,Ct.yaw,Ct.ax,Ct.az,Zt,Ct.y+.45)}}let et=[],It=[];for(let rt=0;rt<X.length;rt++){let nt=X[rt],Ct=rt>0?Math.max(.28,Math.min(.65,nt.y-X[rt-1].y)):.42,Mt=[];for(let Zt=0;Zt<nt.ts.length-1;Zt++){let Yt=nt.ts[Zt+1]-nt.ts[Zt],ee=(nt.ts[Zt]+nt.ts[Zt+1])/2;if(Yt>1.15&&Yt<3.2){let pe=Math.min(.88,Yt-.54),Te=nt.px+nt.ax*(ee-nt.mid),Ae=nt.pz+nt.az*(ee-nt.mid);ne(Te,nt.y,Ae,nt,pe,Ct,rt%2===0,Et(X,rt))}else Yt>=2.4&&Yt<=12&&Mt.push({ri:rt,tMid:ee,gap:Yt,y:nt.y,r:nt})}for(let Zt of Mt){let Yt=null;for(let ee of It)if(Math.abs(Zt.tMid-ee.tMid)<1.2&&Math.abs(Zt.gap-ee.gap)<1.8){Yt=ee;break}if(Yt)Yt.rows.push(Zt),Yt.tMid=(Yt.tMid*(Yt.rows.length-1)+Zt.tMid)/Yt.rows.length;else{let ee={tMid:Zt.tMid,gap:Zt.gap,rows:[Zt]};et.push(ee),Mt._groups=Mt._groups||[]}Zt._group=Yt||et[et.length-1]}It=Mt.map(Zt=>Zt._group);let{eX:ut,eZ:pt,gap:Xt}=S(nt),Jt=!_e&&xt(_t[rt],1)?0:Math.min(.76,Xt-.08);if(Jt>=.34){let Zt=ut+nt.ax*(Xt/2),Yt=pt+nt.az*(Xt/2),ee=Et(X,rt)&&(_e||!_t[rt].link[1]||!!_t[rt].link[1].prev);if(ne(Zt,nt.y,Yt,nt,Jt,Ct,rt%2===0,ee)&&J&&nt.y>=26&&Jt>=.5&&(rt%2===0&&v(Zt,Yt,nt.yaw,.05,.05,nt.y,nt.y+.92)&&h(L,Zt,nt.y+.45,Yt,nt.yaw,.036,.9,.036),rt>0)){let Te=X[rt-1],Ae=Math.max(.7,Math.hypot((nt.px-Te.px)*nt.nx+(nt.pz-Te.pz)*nt.nz,.01)),on=Math.hypot(Ae,Ct),hn=Math.atan2(Ct,Ae),Ke=Zt+nt.nx*(Ae/2),Rn=Yt+nt.nz*(Ae/2);v(Ke,Rn,nt.yaw,.05,Ae/2-.05,nt.y-Ct+.78,nt.y+.95)&&h(A,Ke,nt.y-Ct/2+.88,Rn,nt.yaw,.042,.042,on+.06,hn)}}}for(let rt of et){if(rt.rows.length<2)continue;let nt=rt.rows[0],Ct=rt.rows[rt.rows.length-1],Mt=nt.r,ut=Ct.r,pt=Mt.px+Mt.ax*(rt.tMid-Mt.mid),Xt=Mt.pz+Mt.az*(rt.tMid-Mt.mid),Jt=ut.px+ut.ax*(rt.tMid-ut.mid),Zt=ut.pz+ut.az*(rt.tMid-ut.mid);if(rt.gap<=5.8){let Yt=Math.min(rt.gap-.85,2.8);if(Yt>=1.2){let ee=Jt-ut.nx*.25,pe=Zt-ut.nz*.25;v(ee,pe,ut.yaw,Yt/2+.25,.7,ut.y-.1,ut.y+2.5)&&(h(tt,ee,ut.y+1,pe,ut.yaw,Yt,2,1),h(_,ee,ut.y+2.15,pe,ut.yaw,Yt+.5,.28,1.15),h(I,ee+ut.nx*.62,ut.y+2.15,pe+ut.nz*.62,ut.yaw,.52,.15,.06));for(let Te of[-1,1])for(let Ae of rt.rows){let on=Ae.r.px+Ae.r.ax*(rt.tMid+Te*(Yt/2+.15)-Ae.r.mid),hn=Ae.r.pz+Ae.r.az*(rt.tMid+Te*(Yt/2+.15)-Ae.r.mid);v(on,hn,Ae.r.yaw,.08,.42,Ae.y,Ae.y+.95)&&h(L,on,Ae.y+.42,hn,Ae.r.yaw,.04,.84,.04)}}}else{let Yt=Math.min(rt.gap-1,8.2),ee=(pt+Jt)/2,pe=(Xt+Zt)/2,Te=Math.max(1.8,Math.hypot(Jt-pt,Zt-Xt)+.5),Ae=Math.max(2.2,ut.y-Mt.y+2);for(;Yt>=3&&b(ee,pe,ut.yaw,Yt/2+.15,Te/2+.125,Mt.y,Mt.y+Ae+.28)!==Mt.y;)Yt-=.5;Yt>=3&&v(ee,pe,ut.yaw,Yt/2,Te/2,Mt.y-.1,Mt.y+Ae+.4)&&(h(O,ee,Mt.y+Ae/2,pe,ut.yaw,Yt,Ae,Te),h(_,ee,Mt.y+Ae+.14,pe,ut.yaw,Yt+.3,.28,Te+.25),h(se,ee+ut.nx*(Te/2+.02),Mt.y+Ae*.58,pe+ut.nz*(Te/2+.02),ut.yaw,Yt*.72,.22,.05))}}if(Nt.y>5&&Nt.width>9){let rt=j.px-j.nx*1.35,nt=j.pz-j.nz*1.35;v(rt,nt,j.yaw,1.5,.75,j.y-.2,j.y+2.6)&&(h(tt,rt,j.y+1.05,nt,j.yaw,2.4,2.1,1.1),h(F,rt,j.y+2.22,nt,j.yaw,2.9,.32,1.3),h(I,j.px-j.nx*.66,j.y+2.22,j.pz-j.nz*.66,j.yaw,.52,.14,.06))}if(Vt&&j.y>=te&&qt(U)){let rt=zt(j,it,it),[nt,Ct]=le.plan&&le.plan.center||[0,0],Mt=kt.openDeg||0,ut=Math.abs(Math.atan2(rt.x-nt,-(rt.z-Ct)))*180/Math.PI;if(Mt>0&&ut<Mt)continue;let{depth:pt,outerY:Xt,innerY:Jt}=kt,Zt=Math.atan2(Xt-Jt,pt),Yt=Math.hypot(pt,Xt-Jt),ee=(Xt+Jt)/2,pe=pt/2-de,Te=pt-de;if(Q>15||re%2===0){let on=j.px-j.nx*de,hn=j.pz-j.nz*de;v(on,hn,j.yaw,.7,.8,0,Xt)&&(h(yt,on,Xt/2,hn,j.yaw,1.15,Xt,1.35),h(bt,j.px+j.nx*pe,ee+.35,j.pz+j.nz*pe,j.yaw,.55,.75,Yt,Zt))}let Ae=Q+2.6;h($,rt.x+j.nx*pe,ee,rt.z+j.nz*pe,j.yaw,Ae,1,Yt,Zt),h(lt,rt.x+j.nx*Te,Jt-.35,rt.z+j.nz*Te,j.yaw,Ae,.9,.45),re++}}let V=D=>D.i>0?0:D.part.wallBot;if(!_e)for(let D of r.links)D.dist<.76||(D.prev||H(D,D.x,D.z,D.dist-.36,D.y,D.grounded,1.5,V(D.a),V(D.b)),D.next||Lt(D,D.x,D.z,D.dist-.5,D.y,1.5));if(!Vt&&isFinite(p)&&p>=3&&p<=7){let D=pS(i),U=t&&t.stage,X=U&&n?n(U.setback)-.6:1e9,dt=U&&n?n(U.setback+U.d)+.6:-1e9,Z=U?U.w/2+.6:0,it=(gt,Nt,j,Q)=>{for(let _t=0;_t<Me.length;_t++){let et=Me[_t];if(et.nx*j+et.nz*Q<.7)continue;let It=gt-et.x,rt=Nt-et.z,nt=Math.abs(It*et.nx+rt*et.nz),Ct=Math.abs(It*-et.nz+rt*et.nx);if(nt<1.25&&Ct<et.hw+.3)return!0}return!1};for(let gt=0;gt<D.length;gt++){let Nt=D[gt],j=D[(gt+1)%D.length],Q=j[0]-Nt[0],_t=j[1]-Nt[1],et=Math.hypot(Q,_t);if(et<.5)continue;let It=Q/et,nt=-(_t/et),Ct=It,Mt=(Nt[0]+j[0])/2,ut=(Nt[1]+j[1])/2;nt*-Mt+Ct*-ut<0&&(nt=-nt,Ct=-Ct);let pt=Math.atan2(nt,Ct),Xt=Math.max(1,Math.round(et/5)),Jt=et/Xt;for(let Zt=0;Zt<Xt;Zt++){let Yt=(Zt+.5)/Xt,ee=Nt[0]+Q*Yt-nt*.32,pe=Nt[1]+_t*Yt-Ct*.32;if(Math.abs(ee)<Z&&pe>X&&pe<dt||it(ee,pe,nt,Ct)||!v(ee,pe,pt,Jt/2-.04,.24,.1,p+1))continue;let Te=p+.44;if(h(x,ee,Te/2,pe,pt,Jt+.25,Te,.28),h(_,ee,p+.29,pe,pt,Jt+.25,.32,.34),ye(ee,pe,pt,Math.cos(pt),-Math.sin(pt),Jt+.2,p+.45),Math.abs(nt)>.3&&Math.abs(Ct)>.3){let on=ee-nt*1.4,hn=pe-Ct*1.4;v(on,hn,pt,Jt/2,1.1,p-.6,p+.4)&&h(k,on,p-.35,hn,pt,Jt+1.2,.8,2.4)}}}}if(jt){let D=Wt,U=le.walls,X=3,dt=D.chamfer||0,Z=Math.floor((U.x-D.w/2+dt)/X),it=Math.floor((U.z-D.d/2+dt)/X),gt=p-.02;for(let Nt of[-1,1])for(let j of[-1,1])for(let Q=0;Q<Z;Q++)for(let _t=0;_t<it;_t++){let et=U.x-(Q+.5)*X,It=U.z-(_t+.5)*X;et-X/2+It-X/2<jt+.6||v(Nt*et,j*It,0,X/2-.02,X/2-.02,gt-.7,gt+.2)&&h(k,Nt*et,gt-.4,j*It,0,X,.8,X)}}let Rt=!1;if(s>1.2&&u>12&&m){let D=[...y].sort((It,rt)=>It-rt),U=[...g].sort((It,rt)=>It-rt),X=[],dt=[];for(let It=1;It<D.length;It++)D[It]-D[It-1]>=1.4&&X.push((D[It]+D[It-1])/2);for(let It=1;It<U.length;It++)U[It]-U[It-1]>=2.2&&dt.push((U[It]+U[It-1])/2);let Z=(It,rt)=>It.length?It.reduce((nt,Ct)=>Math.abs(nt-rt)<Math.abs(Ct-rt)?nt:Ct):rt,it=(i.floor&&i.floor.d||160)/2,gt=Z(X,-20),Nt=Z(X,20),j=Z(dt,f+(d-f)*.48),Q=Math.min(d+3,it-3.5),_t=[[gt,j],[Nt,j],[gt,Q],[Nt,Q]];for(let[It,rt]of _t)if(v(It,rt,0,.55,.55,-.5,5)){for(let nt of[-.36,.36])for(let Ct of[-.36,.36])h(ht,It+nt,7.25,rt+Ct,0,.12,14.5,.12);for(let nt of[4.5,9,13.8])h(ht,It,nt,rt,0,.92,.11,.92);for(let nt=0;nt<6;nt++)h(Gt,It,11.2+nt*.46,rt+.46,0,1,.38,.62,.18+nt*.03);h(q,It,14.75,rt,0,.18,.18,.18)}let et=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(!et||!et.low){let It=et?et.at[0]:0,rt=et?n(et.at[1]):Math.min(d+4.5,it-3.5),nt=et?et.w-.6:9,Ct=et?et.d-.4:5,Mt=et&&et.h||3;v(It,rt,0,nt/2+.2,Ct/2+.2,-.5,Mt+1)&&(Rt=!!et,h(Ht,It,Mt/2,rt,0,nt,Mt,Ct),h(Ht,It,Mt+.15,rt,0,nt+.6,.24,Ct+.4),h(se,It,Math.min(1.35,Mt*.55),rt-(et?Ct/2-.1:1.6),0,Math.min(5.5,nt*.72),.18,.35))}}let W=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(W&&n&&!Rt){let[D,U]=[W.at[0],n(W.at[1])],X=Math.min(W.w,8.8),dt=Math.min(W.d,4.4);if(v(D,U,0,X/2,dt/2,-.5,1.4)){h(Ht,D,.08,U,0,X,.16,dt),h(Ht,D,.56,U-dt/2+.45,0,X*.86,.8,.7);for(let Z of[-1,1])h(Ht,D+Z*X*.36,.7,U+dt/2-.35,0,X*.2,1.08,.55);for(let Z of[-.28,0,.28])h(Ht,D+Z*X,1.12,U-dt/2+.4,0,.72,.34,.05),h(se,D+Z*X,1.12,U-dt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let D=t.stage,U=Array.isArray(t.screens)?t.screens:[],X=16;for(let _t of U)Math.abs(_t.at[0])-_t.w/2<D.w/2+2&&(X=Math.max(X,_t.at[1]+_t.h/2+1));Vt||(X=Math.min(X,Ot(0,n(D.setback+D.d))-2.2));let dt=n(D.setback+3),Z=n(D.setback+D.d-1.5),it=(dt+Z)/2,gt=Math.max(2,Math.abs(Z-dt));h(Bt,0,X+.3,Z,0,D.w+2,.45,.45);for(let _t of[-1,1]){let et=_t*(D.w*.38);if(h(Bt,et,X+.3,it,0,.42,.42,gt),!Vt){let It=Math.max(.5,Ot(et,Z)-(X+.5));h(Bt,et,X+.5+It/2,Z,0,.09,It,.09)}}let Nt=Math.min(D.w*.44,(i.floor&&i.floor.w||54)*.36),j=Z-.3,Q=Math.min(X-.5,14.5*Math.max(1,s*.85));for(let _t of[-1,1]){let et=_t*Nt;if(!v(et,j,0,.85,.85,Q-5.2,Q+1))continue;h(Bt,et,Q,j,0,1.35,.22,.95);let It=Math.max(.3,X-Q);h(Bt,et,Q+It/2,j,0,.1,It,.1);for(let rt=0;rt<8;rt++)h(Gt,et,Q-.45-rt*.42,j+Math.pow(rt,1.4)*.03,0,1.25,.34,.72,.08+rt*.055)}}return{parapets:x,fascia:_,glassPanels:P,rails:A,posts:L,underWalls:O,pilasters:z,sideCaps:E,concourses:k,rearWalls:G,stairs:K,strips:vt,vomTunnels:tt,vomHeaders:F,vomSigns:I,cols:yt,trusses:bt,canopies:$,canopyLips:lt,darkMetal:ht,spkBoxes:Gt,beacons:q,fohParts:Ht,fohGlow:se,stageRig:Bt}}var ih=4;function ug({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null,bowl:a=null}){let l=vS({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:a}),c=new Ee(1,1,1),u=new ze(1,1,2,2);u.rotateX(Math.PI/2);{let T=u.attributes.position,h=new Float32Array(T.count*3);for(let x=0;x<T.count;x++){let _=T.getZ(x)+.5,P=Math.abs(T.getX(x))>.25?.9:1,A=(.68+.42*_)*P;h[x*3]=h[x*3+1]=h[x*3+2]=A}u.setAttribute("color",new Un(h,3))}let p=new Ee(1,1,1),f=p.attributes.position,d=new Float32Array(f.count*3);for(let T=0;T<f.count;T++){let h=f.getY(T)>0?1.12:.42;d[T*3]=d[T*3+1]=d[T*3+2]=h}p.setAttribute("color",new Un(d,3));let m=new we({vertexColors:!0}),y=[wd(p,m,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),wd(p,m,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],ih),wd(c,new Se({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),cl(c,new Se({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,ih),cl(c,new Se({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let T of y)T&&i.add(T);let g=new Se({color:"#247a58",toneMapped:!1}),v=cl(c,g,l.vomSigns);v&&i.add(v);let b=new Se({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),S=cl(c,b,l.strips,ih);S&&i.add(S),o||(o=new en,i.add(o));let M=[[c,new we({color:"#5a606c"}),l.trusses],[u,new we({color:"#505766",vertexColors:!0,side:Vn}),l.canopies],[c,new we({color:"#3a3f4a"}),l.canopyLips]];for(let[T,h,x]of M){let _=cl(T,h,x,ih);_&&o.add(_)}return t.id==="taipei-dome"&&t.frames?jm({scene:i,venue:t}):t.id==="tokyo-dome"?Qm({scene:i,venue:t}):t.id==="kyocera-dome-osaka"?tg({scene:i,venue:t}):t.id==="ntsu-arena"?sg({scene:i,venue:t}):t.id==="nissan-stadium"?rg({scene:i,venue:t}):t.id==="ariake-arena"?og({scene:i}):t.id==="asue-arena-osaka"?ag({scene:i}):t.id==="port-messe-nagoya"&&lg({scene:i}),{ceilingGroup:o,stripsMat:S?b:null,exitMat:v?g:null}}var Ad=1024,Ed=1024,xS={half:84.39/2,r:36.5,lane:1.22},yS={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},_S={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},MS={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},bS={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},ul=27.43,Td=1.4;function hg({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new lo;l.forEach(([S,M],T)=>T?c.lineTo(S,-M):c.moveTo(S,-M));let u=new Aa(c),p=u.attributes.position,f=u.attributes.uv,d=-r,m=r,y=-o,g=o;for(let S=0;S<p.count;S++)d=Math.min(d,p.getX(S)),m=Math.max(m,p.getX(S)),y=Math.min(y,p.getY(S)),g=Math.max(g,p.getY(S));for(let S=0;S<p.count;S++)f.setXY(S,(p.getX(S)-d)/(m-d),(p.getY(S)-y)/(g-y));let v=new Ln({color:"#c4c8d0",map:SS({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:d,x1:m,y0:y,y1:g}),roughness:.88,metalness:.04}),b=new Qt(u,v);return b.rotation.x=-Math.PI/2,b.raycast=()=>{},{mesh:b}}function SS({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=Ad,c.height=Ed;let u=c.getContext("2d"),p=Ad/(o-r),f=Ed/(l-a),d=E=>(E-r)*p,m=E=>(E+l)*f,y=-a,g=(E,k,G,K,vt)=>{u.fillStyle=E,u.fillRect(d(k),m(G),(K-k)*p,(vt-G)*f)},v=(E,k,G,K,vt)=>{let tt=Math.max(1,Math.round(vt*p));u.fillStyle=E,u.fillRect(Math.round(d(k)-tt/2),m(G),tt,(K-G)*f)},b=(E,k,G,K,vt)=>{let tt=Math.max(1,Math.round(vt*f));u.fillStyle=E,u.fillRect(d(G),Math.round(m(k)-tt/2),(K-G)*p,tt)},S=E=>{u.save(),u.setTransform(p,0,0,f,d(0),m(0)),E(),u.restore()},M=(E,k)=>S(()=>{u.beginPath(),s.forEach(([G,K],vt)=>vt?u.lineTo(G,K):u.moveTo(G,K)),u.closePath(),u.lineJoin="round",u.strokeStyle=E,u.lineWidth=k*2,u.stroke()}),T={g:u,x0:r,x1:o,zMin:-l,zMax:y,rect:g,vLine:v,hLine:b,inMetres:S,strokePoly:M},h=i.floor.d/2,x=e&&e.stage,_=x&&n?n(x.setback+x.d):-h,P=x?x.w:24,A=(t||[]).filter(E=>E.kind==="floor"),L=null;if(A.length){L={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let E of A)L.x0=Math.min(L.x0,E.x),L.x1=Math.max(L.x1,E.x),L.z0=Math.min(L.z0,E.z),L.z1=Math.max(L.z1,E.z)}let O=wS(i);if(O==="hall"?ES(T):(O==="track"?CS(T,{..._S,...yS[i.id]}):PS(T,MS[i.id]??h*.78,bS[i.id]),L&&fg(T,"#3e414a",L.x0-Td,_,L.x1+Td,Math.min(y,L.z1+Td),!0)),AS(u),L){let E=Math.max(_+1.2,L.z0-.5);g("#262932",-P/2,_,P/2,E),b("#5a606e",E,-P/2,P/2,.12);let{x:k,w:G}=TS(A),K=_+1,vt=Math.min(y,L.z1+3);g("#282b33",k-G/2,K,k+G/2,vt);for(let tt of[-1,1])v("#6e6a56",k+tt*(G/2-.06),K,vt,.1)}let z=new vn(c);return z.colorSpace=an,z.anisotropy=4,z}function wS(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function TS(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function Cd(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function AS(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(Cd(t,1)*Ad),Math.floor(Cd(t,2)*Ed),1+(t%3===0),1)}function fg({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let u="rgba(12,14,20,.34)",p="rgba(12,14,20,.55)";i(n,s,r,o,a);let f=Math.ceil((o-s)/2),d=Math.ceil((a-r)/2);for(let m=0;m<f;m++)for(let y=0;y<d;y++){let g=Cd(m+1,y+1)-.5,v=s+m*2,b=r+y*2;i(g>0?`rgba(255,255,255,${(g*.07).toFixed(3)})`:`rgba(0,0,0,${(-g*.2).toFixed(3)})`,v,b,Math.min(o,v+2),Math.min(a,b+2))}for(let m=1;m<f;m++)t(m%4?u:p,s+m*2,r,a,.05);for(let m=1;m<d;m++)e(m%4?u:p,r+m*2,s,o,.05);if(l){for(let m of[s,o])t("#2c2f37",m,r,a,.3);e("#2c2f37",a,s,o,.3)}}function ES(i){fg(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function CS({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:u,outer:p,turf:f}){let{half:d,r:m,lane:y}=xS,g=v=>{i.beginPath(),i.moveTo(-v,-d),i.arc(0,-d,v,Math.PI,Math.PI*2),i.lineTo(v,d),i.arc(0,d,v,0,Math.PI),i.closePath()};r(p,t,n,e,s),o(()=>{g(m+a*y),i.fillStyle=c,i.fill(),i.strokeStyle=u,i.lineWidth=.14;for(let S=0;S<=a;S++)g(m+S*y),i.stroke();g(m-.3),i.clip();let v=26,b=(d+m)*2/v;for(let S=0;S<v;S++)i.fillStyle=f[S%2?0:1],i.fillRect(-m,-d-m+S*b,m*2,b+.1);l&&(i.beginPath(),i.rect(-m,-d-m,m*2,(d+m)*2),RS(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function RS(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function PS({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:u="#3c3834"}={}){r(c,t,n,e,s);let p=6;for(let f=n,d=0;f<s;f+=p,d++)d%2&&r("rgba(0,0,0,.13)",t,f,e,Math.min(s,f+p));o(()=>{let f=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(ul*f,l-ul*f),i.lineTo(0,l-ul*f*2),i.lineTo(-ul*f,l-ul*f),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*f,l-130*f),i.lineTo(0,l),i.lineTo(130*f,l-130*f),i.stroke()}),a("#322f2c",4.7),a(u,4.5)}var Rd=192,Co=72,IS=.69,pg=6.5,dg="system-ui, -apple-system, sans-serif";function LS(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,u,p){let f=Math.cos(a),d=Math.sin(a),m=Math.hypot(l,c)+.35;for(let y=Math.floor((r-m)/2);y<=Math.floor((r+m)/2);y++)for(let g=Math.floor((o-m)/2);g<=Math.floor((o+m)/2);g++)for(let v of e.get(n(y,g))||[]){if(v.y+2.1<=u||v.y>=p)continue;let b=v.x-r,S=v.z-o;if(Math.abs(b*f-S*d)<l+.23&&Math.abs(b*d+S*f)<c+.22)return!1}return!0}}function DS(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,u=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*u,a.pz=c+a.az*u}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function NS({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let u=i.px+i.ax*c+i.nx*.5,p=i.pz+i.az*c+i.nz*.5,f=a/2-.02;if(!(i.y<=pg&&s(u,p,i.yaw,f,.2,.2,i.y-.1))&&!s(u,p,i.yaw,f,.14,i.y-.2,i.y+1))return!1}return!0}function FS({seats:i,behind:t,big:e,openRoof:n}){let s=DS(i),r=LS(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:u}=l,{block:p,y:f,yaw:d,width:m}=u;if(t.has(p)||c<4||!(m>=2.2)||!(f>=.45))continue;let y=`${p}|${u.level}`,g=a.get(y);if(g&&g.width>=m)continue;let v=f<=pg,b=f+(v?.29:.12),S=Math.min(Math.max(1.15,m*.16),2.2*o),M=Math.min(v?.3:.62,.44*o);if(!NS(l,S,r))continue;let T=IS;for(let{rb:_,t0:P,t1:A}of s){let L=_.nx*u.nx+_.nz*u.nz;if(L<.96)continue;let O=(P+A)/2-_.mid,z=_.px+_.ax*O-_.nx*.675-u.px,E=_.pz+_.az*O-_.nz*.675-u.pz,k=(z*_.nx+E*_.nz)/L+Math.sqrt(Math.max(0,1-L*L))/L*S/2;if(k+.02<=T||k>1.2||Math.abs(z*_.ax+E*_.az)>(A-P+1.02+S)/2)continue;let G=_.y+1.4,K=n?Math.min(4.5,_.y+1.2):Math.min(6,_.y+2.4);if(G<=b-M/2||G-K>=b+M/2)continue;let vt=A-P+1.02,tt=Math.max(1,Math.round(vt/7.5)),F=vt/tt;for(let I=0;I<tt;I++){let yt=(I+.5)*F-vt/2;if(Math.abs(yt+z*_.ax+E*_.az)>=(F+S)/2)continue;let bt=u.px+z+_.ax*yt-_.nx*.175,$=u.pz+E+_.az*yt-_.nz*.175;if(r(bt,$,_.yaw,F/2-.04,.25,G-K,G+.2)){T=k+.02;break}}}let h=u.px+u.nx*T,x=u.pz+u.nz*T;r(h,x,d,S/2,.02,b-M/2,b+M/2)&&a.set(y,{block:p,yaw:d,width:m,x:h,y:b,z:x,w:S,h:M})}return[...a.values()]}function US(i,t,e,n){let s=document.createElement("canvas");s.width=e*Rd,s.height=n*Co;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},u)=>{let p=Co*l/c;r.setTransform(Rd/p,0,0,1,u%e*Rd,Math.floor(u/e)*Co),r.fillStyle="#171b24",r.fillRect(0,0,p,Co),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,p-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,p-5,Co-5);let f=String(t&&t[a]||a),d=p-24,m=46;r.font=`700 ${m}px ${dg}`;let y=r.measureText(f).width;y>d&&(m=Math.floor(m*d/y),r.font=`700 ${m}px ${dg}`),r.fillStyle="#eef2f8",r.fillText(f,p/2,Co/2+3)});let o=new vn(s);return o.colorSpace=an,o.anisotropy=4,o}function mg({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=FS({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),u=new Float32Array(a*3),p=new Float32Array(a),f=new Float32Array(a*2),d=new Float32Array(a*2);o.forEach((b,S)=>{u.set([b.x,b.y,b.z],S*3),p[S]=b.yaw,f.set([b.w,b.h],S*2),d.set([S%l,Math.floor(S/l)],S*2)});let m=new ze(1,1),y=new Hi;y.index=m.index,y.setAttribute("position",m.getAttribute("position")),y.setAttribute("uv",m.getAttribute("uv")),y.setAttribute("aPos",new nn(u,3)),y.setAttribute("aYaw",new nn(p,1)),y.setAttribute("aSize",new nn(f,2)),y.setAttribute("aCell",new nn(d,2)),y.instanceCount=a;let g=new Ce({uniforms:{uMap:{value:US(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Vn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),v=new Qt(y,g);return v.layers.set(4),v.raycast=()=>{},v.frustumCulled=!1,i.add(v),{mesh:v}}var Pd=()=>{},vg=4,Ro=.25,OS=new Y(0,1,0),zS=new Y(0,0,1);function xg({scene:i,venue:t,roofY:e=(a,l)=>So(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(BS(n,s)),{lightsMat:null};let c=a.walls.x,u=a.walls.z,p=a.plan||{shape:"rect"},f=a.structure||{type:"none"},d=a.finish||{},m={wx:c,wz:u,roof:l,plan:p,struct:f,finish:d,big:n,center:p.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:f.depth||2.4,yAt:e},y=kS(m,o());y.raycast=Pd,i.add(y);let g=[],v=[];f.type==="trusses"?(m.profile==="flat"?KS:qS)(m,g,v):f.type==="trigrid"?ZS(m,g,v):f.type==="crossed"?$S(m,g,v):f.type==="rings"?QS(m,g,v):(Po(m,v,12,p.r*.35),Po(m,v,18,p.r*.68));let b=v.length?new Se({color:"#fff4e0",transparent:!0,opacity:.92}):null,S=[HS(m),gg(YS(),new we({color:f.color||"#626873"}),g),gg(new sn(.5,.5,1,12),b,v)];for(let M of S)M&&(M.raycast=Pd,M.layers.set(vg),r.add(M));return{lightsMat:b}}function BS(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,u=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(u)*n,Math.sin(u)*n+20,Math.sin(c)*Math.cos(u)*n)}let s=new mn;s.setAttribute("position",new He(e,3));let r=new yr(s,new oo({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=Pd,r.layers.set(vg),r}function kS({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:u},p){let f=e.shape==="circle",d=e.r,m;f?m=Math.max(u(o,a),u(o+d,a),u(o,a+d))+1.5:(m=Math.max(u(i,t),u(0,0),u(i,0),u(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),p.repeat.set(f?Math.max(12,Math.round(2*Math.PI*d/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let y=new Qt(f?new sn(d,d,m,64,1,!0):new Ee(i*2,m,t*2),new Ln({color:f&&s.wall==="concrete"?"#56585e":"#4a4c52",map:p,roughness:.9,metalness:.05,side:ti}));return y.position.set(f?o:0,m/2-.05,f?a:0),y}var GS={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function HS({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let y=GS[s.roof]||"#646874",g=n.type==="rings",v=new we({color:y,vertexColors:!0,side:g?Xe:Vn}),b=VS(o,e.r+.5,c,g?(S,M,T)=>jS({plan:e,center:o,yAt:c},S,M,T):null);if(s.roof==="membrane"){let{pitch:S,offset:M}=yg(e,n),T=b.attributes.position,h=[];for(let x=0;x<T.count;x++){let _=T.getX(x)-o[0],P=T.getZ(x)-o[1];h.push((_+P)*Math.SQRT1_2/S-M,(P-_)*Math.SQRT1_2/S-M)}b.setAttribute("uv",new He(h,2)),v.map=WS()}return new Qt(b,v)}let u=a==="flat",p=u?2:28,f=new ze(i*2,t*2,p,p);if(f.rotateX(Math.PI/2),u){let y=new Qt(f,new we({color:"#42464e",side:Vn}));return y.position.y=r.y0+(n.side==="above"?l:0)+.15,y}let d=f.attributes.position;for(let y=0;y<d.count;y++)d.setY(y,c(d.getX(y),d.getZ(y))+Ro);if(f.computeVertexNormals(),s.roof!=="timber-louver")return new Qt(f,new we({color:"#42464e",side:Vn}));let m=XS();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new Qt(f,new we({color:"#c4b4a0",map:m,side:Vn}))}function VS([i,t],e,n,s){let a=[],l=[],c=[],u=(d,m,y)=>{a.push(d,n(d,m)+Ro,m);let g=1.05-.33*(y/10);l.push(g,g,g)};u(i,t,0);for(let d=1;d<=10;d++)for(let m=0;m<48;m++){let y=m/48*Math.PI*2,g=e*d/10;u(i+Math.cos(y)*g,t+Math.sin(y)*g,d)}let p=(d,m)=>d?1+(d-1)*48+m%48:0;for(let d=0;d<10;d++)for(let m=0;m<48;m++){let y=p(d,m),g=p(d+1,m),v=p(d+1,m+1),b=p(d,m+1);c.push(y,g,v),d&&c.push(y,v,b)}s&&s(a,l,c);let f=new mn;return f.setAttribute("position",new He(a,3)),f.setAttribute("color",new He(l,3)),f.setIndex(c),f.computeVertexNormals(),f}function WS(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),u=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,p=Math.round(255*c*u),f=(r*128+o)*4;n.data[f]=p,n.data[f+1]=p,n.data[f+2]=Math.round(p*.985),n.data[f+3]=255}e.putImageData(n,0,0);let s=new vn(t);return s.wrapS=s.wrapT=zi,s.colorSpace=an,s.anisotropy=4,s}function XS(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new vn(i);return s.wrapS=s.wrapT=zi,s.colorSpace=an,s.anisotropy=4,s}function YS(){let i=new Ee(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function gg(i,t,e){if(!e.length)return null;let n=new Je(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function Mi(i,t,e,n,s){let r=new Y(...t),o=new Y(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new Le().compose(r.add(o).multiplyScalar(.5),new Sn().setFromUnitVectors(zS,a),new Y(n,s,l))))}function Id(i,t,e,n,s,r){let a=new Y((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Le().compose(new Y(e,t(e,n)+s,n),new Sn().setFromUnitVectors(OS,a),new Y(r,.08,r)))}function Po({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;Id(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function qS({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let u=0;u<a;u++){let p=-t+3+(t*2-6)*u/(a-1),f=(d,m)=>{let y=-c+c*2*d/l;return[y,s(y,p)+m,p]};for(let d=0;d<=l&&(Mi(r,f(d,-.25),f(d,.9),.2,.2),d!==l);d++)Mi(r,f(d,-.25),f(d+1,-.25),.34,.16),Mi(r,f(d,.9),f(d+1,.9),.3,.16);if(u%3===1)for(let d=-2;d<=2;d++)Id(o,s,d/2*i*.74,p,-.32,.9*n)}}function KS({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,u=8,p=i-.5,f=.24,d=e.y0+f/2,m=e.y0+s;for(let y=0;y<c;y++){let g=-t+6+(t*2-12)*y/(c-1),v=(b,S)=>[-p+p*2*b/u,S,g];for(let b=0;b<=u&&(Mi(a,v(b,d),v(b,m),.14,.14),b!==u);b++){Mi(a,v(b,d),v(b+1,d),f,f),Mi(a,v(b,m),v(b+1,m),f,f);let S=b%2===0;Mi(a,v(b,S?d:m),v(b+1,S?m:d),.16,.16)}if(y%2===0)for(let b=0;b<6;b++)Id(l,o,i*(-.85+.34*b),g,-.04,1.1*r)}}function ZS({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,u=i.r-.4,p=.2,f=(d,m)=>{let y=m/c*Math.PI*2,g=u*d/l,v=e+Math.cos(y)*g,b=n+Math.sin(y)*g;return[v,s(v,b)-.35,b]};for(let d=1;d<=l;d++)for(let m=0;m<c;m++){if(Mi(o,f(d,m),f(d,m+1),p,p),Mi(o,f(d-1,m),f(d,m),p,p),d===1)continue;let y=(d+m)%2;Mi(o,f(d-1,m+y),f(d,m+1-y),p*.8,p*.8)}Po({center:[e,n],yAt:s,big:r},a,8,u*1.5/l),Po({center:[e,n],yAt:s,big:r},a,24,u*(l-1.5)/l)}function yg(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function $S({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=yg(i,t),u=i.r-.4,p=t.thick,f=Math.SQRT1_2;for(let d=0;d<l;d++){let m=(d-(l-1)/2)*c,y=Math.sqrt(u*u-m*m),g=[-y];for(let v=0;v<l;v++){let b=(v-(l-1)/2)*c;Math.abs(b)<y-.5&&g.push(b)}g.push(y);for(let v of[1,-1]){let b=S=>{let M=e+(v>0?m-S:S-m)*f,T=n+(m+S)*f;return[M,s(M,T)+Ro-p/2,T]};for(let S=1;S<g.length;S++)Mi(o,b(g[S-1]),b(g[S]),p,p)}}Po({center:[e,n],yAt:(d,m)=>s(d,m)-p,big:r},a,36,i.r*.94)}var JS=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],_g=.21,hl=48;function jS({plan:i,center:[t,e],yAt:n},s,r,o){let a=f=>n(t+f,e),l=(f,d,m,y,g,v)=>{let b=s.length/3;for(let S=0;S<hl;S++){let M=S/hl*Math.PI*2,T=Math.cos(M),h=Math.sin(M);s.push(t+T*f,d,e+h*f,t+T*m,y,e+h*m),r.push(g,g,g,v,v,v)}for(let S=0;S<hl;S++){let M=b+S*2,T=M+1,h=(S+1)%hl,x=b+h*2,_=x+1;o.push(M,T,_,M,_,x)}};for(let[f,d]of JS){let m=f*i.r,y=d*i.r,g=a(y)-.45,v=g+(a(m)-a(y))*.45;l(m,v,y,g,2.9*.82,2.9),l(m,a(m)+Ro,m,v,2.9*.3,2.9*.55),l(y,g,y,a(y)+Ro,2.9*.6,2.9*.35)}let u=_g*i.r,p=a(u)-.45;l(.02,p+1.1,u*.5,p+.8,2.9*.75,2.9*.85),l(u*.5,p+.8,u,p,2.9*.85,2.9),l(u,p,u,a(u)+Ro,2.9*.6,2.9*.35)}function QS({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=hl,l=(u,p,f)=>{let d=p/a*Math.PI*2,m=t+Math.cos(d)*u*i.r,y=e+Math.sin(d)*u*i.r;return[m,n(m,y)+f,y]};for(let[u,p]of[[_g,.24],[.36,.405],[.525,.565]])for(let f=0;f<a;f++)Mi(r,l(f%2?u:p,f,-.3),l(f%2?p:u,f+1,-.3),.22,.22);let c=[.7,.845,.99];for(let u=1;u<c.length;u++)for(let p=0;p<a;p++){let f=(u+p)%2;Mi(r,l(c[u],p,-.45),l(c[u],p+1,-.45),.4,.4),Mi(r,l(c[u-1],p+f,-.45),l(c[u],p+1-f,-.45),.36,.36)}Po({center:[t,e],yAt:(u,p)=>n(u,p)-.6,big:s},o,36,i.r*.712)}var Mg=.45,tw=.3,ew=6,nw=new Kt("#15171c"),iw=new Kt("#101824"),sw=new Kt("#263850");function rw(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/ew)):1,c=s.w/s.r;for(let u=0;u<l;u++){let p=a*(s.a*Math.PI/180)+(s.curve?((u+.5)/l-.5)*c:0),f=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:f,h:s.h,pad:s.pad??tw,single:l===1,yaw:p+Math.PI,x:r+Math.sin(p)*s.r,y:s.y0+s.h/2,z:o+Math.cos(p)*s.r})}}}return n}function ow(i){return new Le().compose(new Y(i.x,i.y,i.z),new Sn().setFromEuler(new Bi(0,i.yaw,0)),new Y(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Mg))}function bg({venue:i,ceilingGroup:t}){let e=rw(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(f,d,m)=>{f.applyMatrix4(d);let y=f.attributes.position,g=n.length/3;for(let v=0;v<y.count;v++){let b=m(y.getY(v));n.push(y.getX(v),y.getY(v),y.getZ(v)),s.push(b.r,b.g,b.b)}for(let v of f.index.array)r.push(g+v)},a=new Y,l=new Kt;for(let f of e){o(new Ee(1,1,1),ow(f),()=>nw),a.set(Math.sin(f.yaw),0,Math.cos(f.yaw)).multiplyScalar(Mg/2+.03);let d=new Le().makeRotationY(f.yaw).setPosition(f.x+a.x,f.y,f.z+a.z);o(new ze(f.w,f.h),d,m=>l.lerpColors(iw,sw,(m-f.y)/f.h+.5))}let c=new mn;c.setAttribute("position",new He(n,3)),c.setAttribute("color",new He(s,3)),c.setIndex(r);let u=new Se({vertexColors:!0}),p=new Qt(c,u);return p.raycast=()=>{},p.layers.set(4),t.add(p),{boardsMat:u}}function aw(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Sg(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,u]]of r){let p=Math.abs(Math.atan2(l/u-n,c/u-s))*180/Math.PI;o.set(a,e.rules.find(f=>(!f.prefix||a.startsWith(f.prefix))&&(!f.a||p>=f.a[0]&&p<=f.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,u]=l.patch||[1,1];return l.colors[Math.floor(aw(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/u)}`)*l.colors.length)]}}var Ag=1.51;function fl(i,t=18,e=!0,n=!1){let s=[],r=[],o=i.length;for(let c=0;c<o;c++){let[u,p,f,d=0,m=0,y=0]=i[c];for(let g=0;g<=t;g++){let v=g/t*Math.PI*2,b=y?1+y*Math.sin(v*5+.6):1;s.push(d+Math.cos(v)*p*b,u,m+Math.sin(v)*f*b)}}let a=t+1;for(let c=0;c<o-1;c++)for(let u=0;u<t;u++){let p=c*a+u,f=p+1,d=p+a,m=d+1;r.push(p,d,f,f,d,m)}if(e){let c=i[o-1],u=s.length/3;s.push(c[3]||0,c[0],c[4]||0);let p=(o-1)*a;for(let f=0;f<t;f++)r.push(u,p+f+1,p+f)}if(n){let c=i[0],u=s.length/3;s.push(c[3]||0,c[0],c[4]||0);for(let p=0;p<t;p++)r.push(u,p,p+1)}let l=new mn;return l.setAttribute("position",new He(s,3)),l.setIndex(r),l.computeVertexNormals(),l}function lw(i,t){return new Ce({uniforms:{...i,uRimCol:t,uRimStr:{value:.42}},vertexShader:`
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
      }`})}function wg(i,t){let e=new en,n=new Qt(fl([[.075,.068,.074,0,.008,.03],[.18,.056,.062,0,.004,.02],[.34,.052,.058,0,0],[.52,.064,.068,0,0],[.64,.074,.078,0,0]],14,!1,!0),i);e.add(n);let s=new Qt(new sn(.038,.044,.09,12),i);s.position.set(0,.085,.005),e.add(s);let r=new Qt(new Ee(.076,.048,.145),i);r.position.set(0,.036,.055),r.rotation.x=.12,e.add(r);let o=new Qt(new Ii(.038,10,8),i);o.scale.set(1,.62,1.35),o.position.set(0,.024,.118),e.add(o);let a=new Qt(new Ee(.056,.052,.048),i);a.position.set(0,.026,-.026),e.add(a);let l=new Qt(new Ee(.078,.022,.115),i);return l.position.set(0,.011,.068),e.add(l),e.rotation.y=t*.16,e}function Tg(i,t=!1){let e=new en,n=new Qt(new Ii(.056,12,10),i);n.scale.set(1,1.05,.96),e.add(n);let s=new Qt(fl([[-.27,.042,.044],[-.14,.049,.05],[-.02,.055,.055],[.015,.046,.046]],12,!0,!0),i);e.add(s);let r=new en;r.position.set(0,-.265,0),e.add(r);let o=new Qt(new Ii(.042,10,8),i);r.add(o);let a=new Qt(fl([[-.235,.044,.044],[-.18,.036,.038],[-.06,.04,.041],[.01,.039,.04]],12,!0,!0),i);r.add(a);let l=new en;l.position.set(0,-.25,.01),r.add(l);let c=new Qt(new Ii(.031,10,8),i);if(c.scale.set(.75,1.35,.62),c.position.set(0,-.028,0),l.add(c),t){let u=new en;u.position.set(0,-.02,.01),u.rotation.set(-.72,0,-.45);let p=new Qt(new sn(.013,.011,.165,10),i);p.position.y=-.015;let f=new Qt(new Ii(.027,12,10),i);f.position.y=-.112,u.add(p,f),l.add(u)}else for(let u=-1;u<=1;u++){let p=new Qt(new sn(.006,.008,.065,6),i);p.position.set(u*.014,-.072,u===0?.006:0),p.rotation.z=u*.16,l.add(p)}return{shoulder:e,elbow:r,hand:l}}function Eg({U:i,rimColU:t,reduce:e=!1}){let n=lw(i,t),s=new en,r=new en;s.add(r);let o=wg(n,-1);o.position.set(-.095,0,.04);let a=wg(n,1);a.position.set(.105,0,-.035),r.add(o,a);let l=new en;l.position.set(0,.92,0),r.add(l);let c=new Qt(fl([[-.48,.255,.155,0,-.012,.045],[-.3,.215,.135,0,-.008,.03],[-.12,.172,.112,0,-.004,.015],[.06,.128,.092,0,0,0],[.22,.148,.102,0,.005,0],[.37,.186,.092,0,0,0],[.405,.145,.075,0,0,0],[.43,.068,.062,0,0,0]],22,!0,!1),n);l.add(c);let u=new en;u.position.set(0,.41,.005),l.add(u);let p=new Qt(new sn(.043,.05,.11,12),n);p.position.set(0,.045,0),u.add(p);let f=new Qt(new Ii(.098,20,16),n);f.scale.set(.92,1.08,1.02),f.position.set(0,.182,.002),u.add(f);let d=new Qt(new Ii(.064,14,10),n);d.scale.set(.84,1.04,.96),d.position.set(0,.116,.022),u.add(d);let m=new en;m.position.set(0,.19,-.015),u.add(m);let y=new Qt(fl([[-.41,.132,.036,0,-.068,.06],[-.26,.12,.048,0,-.052,.04],[-.12,.106,.066,0,-.028,.02],[-.02,.092,.086,0,-.004,0],[.055,.07,.076,0,.006,0],[.09,.025,.03,0,.01,0]],20,!0,!1),n);m.add(y);let g=Tg(n,!1);g.shoulder.position.set(-.166,.348,0),l.add(g.shoulder);let v=Tg(n,!0);v.shoulder.position.set(.166,.348,0),l.add(v.shoulder);let b=.25,S=0;function M(T,h,x){let _=x&&!e,P=_&&h&&h.hit||0,A=_&&h&&h.raise||0,L=_&&h&&h.jump||0,O=_&&h&&h.swing||0,z=_&&h&&h.cue||"",E=!!(_&&h&&h.playing&&z!=="listen"),k=_&&h&&h.playing&&(A>.62||h.climax||z==="sing"||z==="call"||z==="jump")?1:0,G=_?Math.min(1,.25+A*.45+P*.35+(h&&h.climax?.3:0)):.12;b+=(G-b)*.08,S+=(k-S)*.06;let K=_?Math.sin(O*Math.PI*.5)*(.045+A*.04):0,vt=_?Math.max(0,P*.026+L*Math.abs(Math.sin(O*Math.PI))*.14):0;r.position.set(K,vt,0),r.rotation.y=_?Math.sin(T*.45)*.16-.12:-.14,l.rotation.x=_?.04+b*.07+P*.03:.03,l.rotation.z=_?Math.sin(O*Math.PI*.5)*.045:0,u.rotation.x=_?-.05-S*.12+P*.06:-.03,u.rotation.y=_?Math.sin(T*.72)*.12:.08,m.rotation.x=_?.06+b*.12+P*.07:.04,m.rotation.z=_?-Math.sin(O*Math.PI*.5)*(.06+b*.07):0;let tt=x?E?1:.9:.94;v.shoulder.rotation.set(-1.08*tt-P*.04,-.12,.32+(1-tt)*.06),v.elbow.rotation.set(-2.08*tt-P*.04,0,-.42*tt);let F=S,I=_?Math.sin(O*Math.PI*.5+.8)*.1:0;g.shoulder.rotation.set(-.08*(1-F)+(-.55+I)*F,0,-.42*(1-F)+(-2.12-P*.12)*F),g.elbow.rotation.set(-.32*(1-F)+-.18*F,0,.86*(1-F)+-.12*F)}return M(0,null,!1),{group:s,material:n,update:M,reset(){M(0,null,!1)}}}var cw={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Cg=new Kt("#f59e0b"),sr=60,sh=28,uw=new Y(46,52,78),hw=new Y(0,4,-6),rh=()=>{},dl=new $e;function On(i,t,e,n=1,s=1,r=1,o=0,a=0){return dl.position.set(i,t,e),dl.rotation.set(a,o,0),dl.scale.set(n,s,r),dl.updateMatrix(),dl.matrix.clone()}function rr(i,t,e,n){if(!n.length)return;let s=new Je(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=rh,i.add(s)}function s5(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:u=!1,arrive:p=!0,canvas:f=null,context:d=null,initialSeat:m=null,initialEye:y=1.55,initialStand:g=!0,initialCompare:v=null,onPick:b,onZoom:S,onContextLost:M=null,onContextRestored:T=null}={}){let h=e.venues&&e.venues[t.id]||{},x=new Set(h.behind||[]),_=a?a.z0:-t.floor.d/2,P=_>-t.floor.d/2+.5,A=C=>_+C,L=((e.venues||{})[t.id]||{}).partition,O=L!=null?A(L):null,z=a?a.z1:t.floor.d/2,E=z-_,k=O!=null||P,G=Math.max(1,t.shell.walls.x/57),K=!k||G>1,vt=K?uw.clone().multiplyScalar(G>1?G*1.1:1):new Y(t.shell.walls.x*.9,E*.42,z-E*.05),tt=K?hw.clone().multiplyScalar(G):new Y(0,0,_+E*.45),F=o||e.screens||[],I=(C,B=0)=>new Y(C[0],C[1]+B,A(C[2])),yt={antialias:!u,alpha:!0,powerPreference:"high-performance"};f&&d&&(yt.canvas=f,yt.context=d);let bt=new Bu(yt);bt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let $=Math.min(devicePixelRatio||1,u?1.5:2),lt=$;bt.setPixelRatio(lt),bt.outputColorSpace=an,bt.toneMapping=Ua,bt.toneMappingExposure=1.12,bt.domElement.setAttribute("aria-hidden","true"),bt.domElement.tabIndex=-1,i.prepend(bt.domElement);let ht=new vr,Gt=t.shell.roof.open?"#090f1d":"#15161a";ht.background=new Kt(Gt),ht.fog=new ua(Gt,90*G,220*G);let q=new Hn(50,1,m?.2:1.5,500*G);q.position.copy(vt),q.lookAt(tt);let Ht=new Ca("#fff3e2","#a89f92",1.6);ht.add(Ht);let se=new fo("#fff6ea",1.4);se.position.set(-30,60,40),ht.add(se);let Bt=new fo("#7cc8ff",1.2);Bt.position.set(0,20,-40),ht.add(Bt);let le=t.floor,{mesh:$t}=hg({venue:t,seats:n,prod:e,zStage:A});ht.add($t);let Ot=t.shell.plan||{},[Vt,ce]=Ot.center||[0,0],fe=Math.max(t.shell.walls.x,(Ot.r||0)+Math.abs(Vt))+4,te=Math.max(t.shell.walls.z,(Ot.r||0)+Math.abs(ce))+4,re=new Qt(new ze(fe*2,te*2),new we({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));re.rotation.x=-Math.PI/2,re.position.y=-.02,ht.add(re);let kt=t.shell.walls.x,de=t.shell.walls.z,qt=t.shell.roof,Me=(C,B)=>So(t,C,B),J=new en;ht.add(J);let _e=xg({scene:ht,venue:t,roofY:Me,big:G,mobile:u,ceilingGroup:J,wallPanelTexture:bw}),{boardsMat:ye}=bg({venue:t,ceilingGroup:J});{let C=new we({color:"#121829"}),B=new we({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),ct=t.shell.dropWalls;if(ct)for(let ot of ct.z){if(O!=null&&ot>=O-.5||P&&ot<=_+.5)continue;let At=Me(0,ot),Pt=new Qt(new Ee(kt*2,At-ct.y,.4),B);Pt.position.set(0,(At+ct.y)/2,ot),ht.add(Pt)}if(P){let ot=qt.open||!!le.shape,At=ot?Math.min(e.stage.header?e.stage.header.y:28,Me(0,_)):Me(0,_),Pt=new Qt(new ze(ot?Math.min(kt*2,e.stage.w):kt*2,At),new we({color:"#05070c"}));Pt.position.set(0,At/2,_),ht.add(Pt)}if(O!=null){let ot=Me(0,O),At=new Qt(new ze(kt*2,ot),C);At.rotation.y=Math.PI,At.position.set(0,ot/2,O),ht.add(At)}}let ne=new $e,zt=t.id==="taipei-dome"&&t.frames?null:$u(n);{let C=zt?zt.treads:Km(n),B=new Ee(1,1,1);{let ot=B.attributes.position,At=new Float32Array(ot.count*3);for(let Pt=0;Pt<ot.count;Pt++){let Ut=ot.getY(Pt)>0?ot.getZ(Pt)>0?1.15:.6:.25;At[Pt*3]=At[Pt*3+1]=At[Pt*3+2]=Ut}B.setAttribute("color",new He(At,3))}let ct=new Je(B,new we({color:"#6b6e76",vertexColors:!0}),C.length);C.forEach((ot,At)=>{ne.position.set(ot.x,ot.y,ot.z),ne.rotation.set(0,ot.yaw,0),ne.scale.set(ot.w,ot.h,ot.d),ne.updateMatrix(),ct.setMatrixAt(At,ne.matrix)}),ht.add(ct)}let{stripsMat:wt,exitMat:Wt}=ug({scene:ht,venue:t,prod:e,seats:n,zStage:A,big:G,ceilingGroup:J,bowl:zt}),jt=xw(),N=new we({color:"#ffffff",vertexColors:!0}),w=[],H=new Array(n.length),at=new Array(n.length),ft=new Map,Lt=at,Ft="level",xt=Sg(t,n),Et=null;{let C=new Map,B=(ot,At)=>{let Pt=ot+(At?"|b":""),Ut=C.get(Pt);return Ut||(Ut=new Kt(cw[ot]||"#556"),At&&Ut.multiplyScalar(.45),C.set(Pt,Ut)),Ut},ct=Array.from({length:9},()=>[]);for(let ot=0;ot<n.length;ot++){let At=n[ot];ct[At.kind==="floor"?0:1+(Math.floor((Math.atan2(At.x,At.z)+Math.PI)/(Math.PI*2)*8)&7)].push(ot)}for(let ot of ct){let At=ot.length;if(!At)continue;let Pt=new Je(jt,N,At),Ut=Pt.instanceMatrix.array,ue=new Uint32Array(At);for(let Re=0;Re<At;Re++){let Ge=ot[Re],Ue=n[Ge],Pe=Re*16,_n=Math.cos(Ue.yaw),Qe=Math.sin(Ue.yaw);Ut[Pe]=_n,Ut[Pe+1]=0,Ut[Pe+2]=-Qe,Ut[Pe+3]=0,Ut[Pe+4]=0,Ut[Pe+5]=1,Ut[Pe+6]=0,Ut[Pe+7]=0,Ut[Pe+8]=Qe,Ut[Pe+9]=0,Ut[Pe+10]=_n,Ut[Pe+11]=0,Ut[Pe+12]=Ue.x,Ut[Pe+13]=Ue.y,Ut[Pe+14]=Ue.z,Ut[Pe+15]=1;let ln=B(Ue.kind==="floor"?"1F":Ue.level,x.has(Ue.block));Pt.setColorAt(Re,ln),ue[Re]=Ge,H[Ge]={mesh:Pt,localIdx:Re},ft.set(Ue,Ge),at[Ge]=ln}Pt.instanceMatrix.needsUpdate=!0,Pt.instanceColor&&(Pt.instanceColor.needsUpdate=!0),Pt.computeBoundingBox(),Pt.computeBoundingSphere(),Pt.frustumCulled=!0,Pt.layers.set(4),Pt.userData.globalIndices=ue,ht.add(Pt),w.push(Pt)}}let Dt=new en;Dt.visible=!1,ht.add(Dt);let V=!1;function Rt(){if(V)return;V=!0;let C=new Map;for(let B=0;B<n.length;B++){let ct=n[B],ot=C.get(ct.block);ot||(ot={n:0,x:0,y:0,z:0,floor:ct.kind==="floor"},C.set(ct.block,ot)),ot.n++,ot.x+=ct.x,ct.y>ot.y&&(ot.y=ct.y),ot.z+=ct.z}C.size&&Dt.add(fw(C,t.names))}let W=e.stage,D=new en;ht.add(D);let U=Mw();U.repeat.set(Math.max(4,Math.round(W.w/4)),Math.max(2,Math.round(W.d/4)));let X=new Ln({color:"#1a2030",map:U,roughness:.16,metalness:.62}),dt=new Qt(new Ee(W.w,W.h,W.d),X);dt.position.set(0,W.h/2,A(W.setback+W.d/2)),D.add(dt);let Z=Sm(),it={uVidCol:{value:new Kt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},gt=new Ce({uniforms:{...Z,...it},..._i,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),Nt=new Qt(new ze(W.w*.98,W.d*.96),gt);Nt.rotation.x=-Math.PI/2,Nt.position.set(0,W.h+.016,A(W.setback+W.d/2)),Nt.raycast=rh,D.add(Nt);let j=new ze(1,1),Q={value:new Kt("#5fd4ff")};function _t(C,B=1,ct=.65){let ot=new Ce({uniforms:{...Z,uMap:{value:C},uRimCol:Q,uOp:{value:B},uRim:{value:ct},uStep:{value:[1/(C.image?C.image.width:160),1/(C.image?C.image.height:180)]}},transparent:!0,depthWrite:!1,side:Xe,vertexShader:`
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
        }`}),At=new Qt(j,ot);return At.raycast=rh,At.frustumCulled=!1,At}let et={guitar:null,bass:null,list:[]};{let C=new Ln({color:"#10141f",roughness:.65,metalness:.25}),B=new Ee(.95,.36,.55),ct=A(W.setback+W.d-.7),ot=W.w>45?8:6,At=[];for(let Ge=0;Ge<ot;Ge++)At.push(On(((Ge+.5)/ot-.5)*(W.w*.72),W.h+.18,ct,1,1,1,0,.28));rr(D,B,C,At);let Pt=e.cage&&e.cage.baseH?e.cage:null,Ut=A(W.setback+Math.min(W.d-2,Pt?Pt.at[2]-W.setback+Pt.d/2+1.4:W.riser?(W.riser.z||0)+W.riser.d+2.2:W.d*.55)),ue=Pt?Math.max(Pt.w*.76,8.6):Math.min(W.w*.36,14),Re=[["guitar",-ue],["drums",-ue*.34],["bass",ue*.34],["keys",ue]];for(let[Ge,Ue]of Re){let Pe=_t(Sw(Ge),.9,.55);Pe.scale.set(Ge==="drums"?2.1:1.4,1.95,1),Pe.position.set(Ue,W.h+.98,Ut),D.add(Pe);let _n={role:Ge,mesh:Pe,x:Ue,z:Ut,baseRim:.55};et.list.push(_n),(Ge==="guitar"||Ge==="bass")&&(et[Ge]=_n)}}let It=mg({scene:ht,venue:t,seats:n,behind:x,big:G,U:Z});Z.uFog.value=.011,Z.uCen.value=[0,7],Z.uReduce.value=c?1:0;let rt=Em(Z);rt.uniforms.uBarHalfW.value=W.w*.5;let nt=new Qt(new Ee(W.w,.14,.06),rt);nt.position.set(0,W.h-.08,A(W.setback+W.d)+.03),D.add(nt);let Ct={front:A(W.setback+W.d),top:W.h,truss:16,back:z,width:t.floor.w,cage:I(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},Mt=Nm({renderer:bt,scene:ht,U:Z,reduce:c,mobile:u,seats:n,stage:Ct}),ut=W.riser;if(ut){let C=W.setback+(ut.z||0),B=new Qt(new Ee(ut.w,ut.h,ut.d),X);B.position.set(0,W.h+ut.h/2,A(C+ut.d/2)),D.add(B);let ct=new Qt(new ze(ut.w,ut.h));Mt.add(ct,"riser",{w:ut.w,h:ut.h,x:0,y:W.h+ut.h/2}),ct.position.set(0,W.h+ut.h/2,A(C+ut.d)+.03),D.add(ct);for(let ot of ut.boxes||[]){let At=C+(ot.z==null?(ut.d-ot.d)/2:ot.z)+ot.d/2,Pt=W.h+ut.h,Ut=new Qt(new Ee(ot.w,ot.h,ot.d),X);Ut.position.set(ot.x,Pt+ot.h/2,A(At)),D.add(Ut);let ue=new Qt(new ze(ot.w,ot.h));Mt.add(ue,"box",{w:ot.w,h:ot.h,x:ot.x,y:Pt+ot.h/2}),ue.position.set(ot.x,Pt+ot.h/2,A(At+ot.d/2)+.03),D.add(ue)}}for(let[C,B,ct,ot]of W.hang||[]){let At=new Qt(new Ee(ct,ot,1.2),new we({color:"#07090f"}));At.position.set(C,B+ot/2,A(W.setback+1)),D.add(At)}let pt=e.cage,Xt=I(pt.at),Jt=new en;Jt.position.copy(Xt),D.add(Jt);let Zt=new Ln({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),Yt=new ho("#5fd4ff",16,95*G,1.35);Yt.position.set(Xt.x,Xt.y+3.2,Xt.z+5),ht.add(Yt);let ee=Math.min(34,Math.max(18,E*.42)),pe={uVidCol:{value:new Kt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},Te=new Ce({uniforms:{...Z,...pe},transparent:!0,depthWrite:!1,blending:Tn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),Ae=new Qt(new ze(W.w*1.45,ee),Te);Ae.rotation.x=-Math.PI/2,Ae.position.set(0,.025,A(W.setback+W.d)+ee/2-1),ht.add(Ae);{let C=2*(pt.w+pt.d),B=pt.bars,ct=new sn(pt.bar,pt.bar,pt.h,6),ot=[];if(pt.shape==="round")for(let At=0;At<B;At++){let Pt=At/B*Math.PI*2;ot.push(On(Math.cos(Pt)*pt.w/2,pt.h/2,Math.sin(Pt)*pt.d/2))}else for(let At=0;At<B;At++){let Pt=At/B*C,Ut,ue;Pt<pt.w?(Ut=-pt.w/2+Pt,ue=-pt.d/2):(Pt-=pt.w)<pt.d?(Ut=pt.w/2,ue=-pt.d/2+Pt):(Pt-=pt.d)<pt.w?(Ut=pt.w/2-Pt,ue=pt.d/2):(Pt-=pt.w,Ut=-pt.w/2,ue=pt.d/2-Pt),ot.push(On(Ut,pt.h/2,ue))}if(rr(Jt,ct,Zt,ot),pt.shape==="round"){if(pt.baseH){let Ut=new Ce({uniforms:{...Z},side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),ue=new Qt(new sn(pt.w/2,pt.w/2,pt.baseH,48,1,!0),Ut);ue.position.y=-pt.baseH/2,Jt.add(ue);let Re=new Qt(new sn(pt.w/2,pt.w/2,.08,48),X);Re.position.y=-.04,Jt.add(Re)}if(pt.ledMesh){let Ut=new Ce({uniforms:{...Z},transparent:!0,depthWrite:!1,side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
            }`}),ue=new Qt(new sn(pt.w/2-.03,pt.w/2-.03,pt.h,48,1,!0),Ut);ue.position.y=pt.h/2,ue.renderOrder=2,Jt.add(ue)}let At=Math.max(2,Math.round(pt.h/2.2)+1),Pt=pt.ledMesh?Array.from({length:At},(Ut,ue)=>ue===0?.04:ue===At-1?pt.h:ue/(At-1)*pt.h):[.04,pt.h];for(let Ut of Pt){let ue=new Qt(new sn(pt.w/2,pt.w/2,Ut===pt.h||Ut<.1?.12:.04,40,1,!0),Zt);ue.position.y=Ut,Jt.add(ue)}}else{let At=[];for(let Pt of[.04,pt.h])for(let[Ut,ue,Re,Ge]of[[pt.w,.08,0,-pt.d/2],[pt.w,.08,0,pt.d/2],[.08,pt.d,-pt.w/2,0],[.08,pt.d,pt.w/2,0]])At.push(On(Re,Pt,Ge,Ut,.08,ue));rr(Jt,new Ee(1,1,1),Zt,At)}if(pt.roof==="flat"){let At=new Qt(pt.shape==="round"?new sn(pt.w/2,pt.w/2,.04,32).toNonIndexed():new ze(pt.w,pt.d),new Se({color:"#101522",transparent:!0,opacity:.6,side:Xe}));pt.shape!=="round"&&(At.rotation.x=-Math.PI/2),At.position.y=pt.h,Jt.add(At)}var on=vw(),hn=gw(),Ke=new Gi(new Ri({map:on,color:"#5fd4ff",transparent:!0,opacity:.55,blending:Tn,depthWrite:!1,toneMapped:!1}));Ke.scale.set(2.3,2.5,1),Ke.position.set(0,.95,-.18),Jt.add(Ke);var Rn=Eg({U:Z,rimColU:Q,reduce:c}),Jn=Rn.group;Jn.position.set(0,0,0),Jt.add(Jn);var R=new Ce({uniforms:{...Z,uCol:{value:new Kt("#7cc8ff")},uI:{value:.22}},..._i,vertexShader:`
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
        ${Ka}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), ndv = max(dot(normalize(vN), V), 1e-4);
          float profile = pow(ndv, 1.5) * 0.6 + pow(ndv, 4.4) * 0.9;
          float fall = (1.0 - smoothstep(0.74, 1.0, vT)) * smoothstep(0.0, 0.06, vT) / (1.0 + vT * vT * 2.2);
          float a = uI * 1.35 * profile * fall * hazePhase(c) * axialFade(c);
          float gain = mix(min(0.8, a), min(1.85, a * 1.15), uHdr);
          gl_FragColor = vec4(beamColor(uCol, ndv, uHdr) * gain, min(1.0, gain));
          #include <colorspace_fragment>
        }`}),st=new Qt(new va(pt.w*.75,12,24,1,!0),R);st.position.set(0,6,0),Jt.add(st)}let mt=null,St=[],Tt=yw(),oe=new Kt("#1d222c"),ge=new Kt("#8892a6"),ae=new Kt("#6e788e"),he=new Mr({matcap:Tt,color:oe}),be=new Mr({matcap:Tt,color:ge}),Ne=new Se({color:"#28324a"}),Ze=on,xe=[],Be=[],En=[];for(let C of F){let B=I(C.at),ct=(C.yaw||0)*Math.PI/180,ot=Math.sin(ct),At=Math.cos(ct);if(xe.push(On(B.x-ot*.24,B.y,B.z-At*.24,C.w+.28,C.h+.28,.36,ct)),C.w>=4.5){let Ue=Math.min(9,Math.max(2,Math.round(C.w/2.6)));for(let Pe=0;Pe<Ue;Pe++){let _n=((Pe+.5)/Ue-.5)*(C.w*.92),Qe=B.x+At*_n-ot*.48,ln=B.z-ot*_n-At*.48;xe.push(On(Qe,B.y,ln,.14,C.h+.16,.24,ct))}for(let Pe of[-C.h*.32,C.h*.32])xe.push(On(B.x-ot*.52,B.y+Pe,B.z-At*.52,C.w*.96,.16,.18,ct))}for(let Ue of[-1,1])for(let Pe of[-1,1]){let _n=B.x+At*(Ue*(C.w/2+.12))-ot*.18,Qe=B.z-ot*(Ue*(C.w/2+.12))-At*.18;Be.push(On(_n,B.y+Pe*(C.h/2+.12),Qe,.28,.28,.44,ct))}let Pt=C.feed==="penlight",Ut=Pt?pw(Z,dw(C.w/C.h,l),C.w/C.h,c):void 0,ue=new Qt(new ze(C.w,C.h),Ut);Pt||Mt.add(ue,C.role||(C.feed==="cam"?"side":C.w/C.h<.3?"strip":"wall"),{w:C.w,h:C.h,x:B.x,y:B.y}),ue.position.copy(B),ue.rotation.y=ct,ht.add(ue),Pt&&!mt&&(mt={sc:C,mesh:ue,pos:B,art:ue.material});let Re=B.y+C.h/2+.34;Be.push(On(B.x-ot*.22,Re,B.z-At*.22,C.w+.48,.24,.46,ct)),Be.push(On(B.x-ot*.22,Re+.24,B.z-At*.22,C.w+.32,.14,.34,ct));let Ge=Math.max(.55,C.w*.34);for(let Ue of[-1,1]){let Pe=B.x+At*(Ue*Ge)-ot*.24,_n=B.z-ot*(Ue*Ge)-At*.24;if(qt.open){let Qe=B.y+C.h/2;if(Qe>.4){let ln=B.x+At*(Ue*Ge)-ot*.58,ke=B.z-ot*(Ue*Ge)-At*.58;Be.push(On(ln,Qe/2,ke,.38,Qe,.38,ct))}}else{xe.push(On(Pe,Re+.54,_n,.46,.52,.42,ct));let ln=Me(Pe,_n)-(Re+.78);ln>.4&&En.push(On(Pe,Re+.78+ln/2,_n,1,ln,1))}}if(C.w>=3&&C.h>=2.5){let Ue=new Se({map:Ze,color:"#3898e8",transparent:!0,opacity:.06,blending:Tn,depthWrite:!1,side:Xe,toneMapped:!1}),Pe=new Qt(new ze(C.w*1.48,C.h*1.42),Ue);Pe.position.set(B.x-ot*.52,B.y,B.z-At*.52),Pe.rotation.y=ct,Pe.layers.set(2),ht.add(Pe),St.push({mat:Ue,isMain:C.feed==="penlight"})}}rr(ht,new Ee(1,1,1),he,xe);let pn=(C,B,ct,ot,At)=>n.some(Pt=>Pt.kind!=="floor"&&Pt.y<At&&Pt.x>C-.4&&Pt.x<B+.4&&Pt.z>ct-.4&&Pt.z<ot+.4),Fe=A(W.setback+W.d),qn=[2.5,5.5,8.5],ve=Fe-1.2,zn=[-1,1].map(C=>{let B=C*(W.w/2+1.2);return pn(B-.5,B+.5,ve-.5,ve+.5,W.h+10)?C*(W.w/2-.8):B});for(let C of zn){let B=Math.abs(C)>W.w/2?0:W.h,ct=W.h+9.1;for(let ot of[-.28,.28])Be.push(On(C,(B+ct)/2,ve+ot,.07,ct-B,.07));for(let ot=B+.6;ot<ct;ot+=1.1)Be.push(On(C,ot,ve,.05,.05,.56))}rr(ht,new Ee(1,1,1),be,Be),rr(ht,new sn(.04,.04,1,5),Ne,En);let Ve=new en;Ve.visible=!1,ht.add(Ve);let Xi=W.w+4,Bn=_w(Xi),Ls=new Mr({matcap:Tt,color:ae,alphaMap:Bn,alphaTest:.45,side:Xe}),Nn=Math.max(16,...F.filter(C=>Math.abs(C.at[0])-C.w/2<W.w/2+2).map(C=>C.at[1]+C.h/2+1));Ct.truss=Nn;let is=new Qt(new Ee(Xi,.65,.65),Ls);is.position.set(0,Nn+.3,A(W.setback+3)),D.add(is);let je=new Qt(new Ee(Xi,.52,.52),Ls);je.position.set(0,Nn+.35,Fe-.3),D.add(je);let Mn=W.w>=50?5:3,pi=Nn+.45,xn=Fe+2.2,wn=Math.min(8.5,W.w*.16),bi=[],Ds=[],Ld=[];for(let C=0;C<Mn;C++){let B=Mn>1?C/(Mn-1)*2-1:0,ct=B*(W.w*.38),ot=Math.min(qt.open?pi+1.2:Me(ct,xn)-1.2,pi+Math.abs(B)*.35),At=xn+(1-Math.abs(B))*1.1,Pt=-B*.22;bi.push({x:ct,y:ot,z:At,yaw:Pt,w:wn}),Ds.push(On(ct,ot+.24,At,wn,.34,.42,Pt));let Ut=new Qt(new Ee(wn*.94,.1,.06),rt);if(Ut.position.set(ct,ot+.04,At+.22),Ut.rotation.y=Pt,Ut.raycast=rh,D.add(Ut),qt.open){let ue=Math.max(1.2,At-(Fe-.3));Ds.push(On(ct,ot+.35,(At+Fe-.3)/2,.22,.24,ue))}else for(let ue of[-1,1]){let Re=ct+Math.cos(Pt)*ue*(wn*.36),Ge=At-Math.sin(Pt)*ue*(wn*.36),Ue=Me(Re,Ge)-(ot+.4);Ue>.5&&Ld.push(On(Re,ot+.4+Ue/2,Ge,1,Ue,1))}}if(qt.open){let C=Nn+.35;for(let B of[-1,1])Ds.push(On(B*(W.w/2+.4),C/2,Fe-.3,.38,C,.38)),Ds.push(On(B*(W.w/2+.4),Nn+.35,(A(W.setback+3)+Fe-.3)/2,.32,.34,Math.abs(Fe-.3-A(W.setback+3))))}if(rr(D,new Ee(1,1,1),be,Ds),rr(D,new sn(.035,.035,1,5),Ne,Ld),W.header){let C=A(W.setback+(W.header.z||1.8)),B=W.header.y||Nn-.2,ct=new Qt(new Ee(W.header.w,.36,.42),be);ct.position.set(0,B+.22,C),D.add(ct);let ot=new Qt(new Ee(W.header.w,.16,.08),rt);ot.position.set(0,B,C+.24),D.add(ot)}let Pg=u?10:14,oh=new Qt(new ze(1,1),Cm(Z,Pg,[W.w-2,W.h*.8]));oh.scale.set(W.w-2,W.h*.8,1),oh.position.set(0,W.h/2,Fe+.04),Ve.add(oh);let pl=mt?mt.sc.w:20,ah=mt?mt.pos.y+mt.sc.h/2:12.6,Ig=mt?mt.pos.z:A(1);mt&&(Z.uCen.value=[mt.pos.x,mt.pos.y]);let Lg=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let C of W.panels===!1?[]:[-1,1]){let B=pl/2+.8;for(let[ct,ot,At]of Lg){let Pt=C*(B+ct/2),Ut=Ig-.4-At;if(pn(Pt-ct/2,Pt+ct/2,Ut-.2,Ut+.2,ah+ot))break;let ue=qt.open?ah+ot:Math.min(ah+ot,Me(Pt,Ut)-1),Re=new Qt(new ze(1,1));Mt.add(Re,"panel",{w:ct,h:ue-W.h,x:Pt,y:(W.h+ue)/2,group:"panels"}),Re.scale.set(ct,ue-W.h,1),Re.position.set(Pt,(W.h+ue)/2,Ut),Ve.add(Re),B+=ct+.4}}Mt.finalize();let Io=new ho("#5fd4ff",0,145*G,1.4);Io.position.set(0,Math.min(20,Nn+2),Fe+Math.min(18,E*.2)),ht.add(Io);let Dg=[[-(W.w/2-1.5),1],[W.w/2-1.5,1],[-(W.w/2-6),1],[W.w/2-6,1],[-(pl/2+1),0],[pl/2+1,0]],lh=Fm(Z,Dg.map(([C,B])=>({x:C,y:W.h+(!B&&ut&&Math.abs(C)<ut.w/2+.5?ut.h:0),z:B?Fe-1:A(W.setback+1),sx:B?2.2:1.8,sy:B?10:8})));lh.visible=!1,Ve.add(lh);let ch=u?Mn*2:Mn*3,Ns=Bm(Ve,Z,u?{truss:8,pod:ch,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:ch,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:u?1:2,reduce:c}),Ng=pt.at[2]-pt.d/2,Fg=Math.min(1/0,...(ut&&ut.boxes||[]).map(C=>Math.abs(C.x)-C.w/2-.2)),Ug=A(Math.min(W.setback+1.2,Ng-.35)),Tw=Math.min(pt.w/2+2.2,Fg,ut?ut.w/2-.4:1/0),uh=[];if(ut){let C=W.setback+(ut.z||0);uh.push({x0:-ut.w/2,x1:ut.w/2,z0:A(C),z1:A(C+ut.d),y:W.h+ut.h})}uh.push({x0:-W.w/2,x1:W.w/2,z0:A(W.setback),z1:Fe,y:W.h});let Og=new Y(Xt.x,Xt.y+pt.h+1.2,Xt.z),ml=Math.max(1,Math.round(ch/Mn));Ns.beams.forEach(C=>{let{kind:B,i:ct,n:ot}=C.userData,At=(ct-(ot-1)/2)/Math.max(1,(ot-1)/2);if(B==="truss")C.position.set(At*(W.w/2),Nn,Fe-.3);else if(B==="pod"){let Pt=Math.min(Mn-1,Math.floor(ct/ml)),Ut=ml>1?ct%ml/(ml-1)*2-1:0,ue=bi[Pt];C.position.set(ue.x+Math.cos(ue.yaw)*Ut*(ue.w*.38),ue.y,ue.z-Math.sin(ue.yaw)*Ut*(ue.w*.38))}else if(B==="mh")C.position.set(At*(W.w/2-1.4),W.h+.14,Fe+.08);else if(B==="up")C.position.set(At*(W.w/2-.8),.16,Fe+.55);else if(B==="back"){let Pt=Math.max(1,ot/2),Ut=ct>=Pt,ue=Pt>1?ct%Pt/(Pt-1):.5,Re=Math.min(W.w*.42,Math.max(pl*.46,pt.w*.7)),Ge=W.w/2-.6,Ue=(Ut?1:-1)*(Re+ue*Math.max(1.5,Ge-Re));C.position.set(Ue,.16,Fe+.95)}else if(B==="boom")C.position.set(zn[ct%2],W.h+qn[Math.floor(ct/2)],ve);else{let Pt=Math.min(z-6,de-4),Ut=(ct?1:-1)*Math.min(30,kt-8);C.position.set(Ut,Math.min(20,Me(Ut,Pt)-2),Pt)}}),Ns.placeLenses();let Dd=Ot.shape==="circle"&&Ot.r?{x:kt,z:de,r:Ot.r-2,cx:Vt,cz:ce}:{x:kt,z:de},Cr=Gm({scene:ht,stage:D,U:Z,st:W,mainScreen:mt,cagePos:Xt,front:Fe,trussY:Nn,zBack:z,venue:t,seats:n,fxCfg:h.fx,roofY:qt.open?null:Me,roofBounds:Dd,mobile:u,reduce:c,silhouetteTex:hn,glowTex:on}),Ni=Vm({scene:ht,camera:q,U:Z,st:W,front:Fe,trussY:Nn,zBack:z,venue:t,towers:[...zn.flatMap(C=>[4,7].map(B=>[C,W.h+B,ve+.3])),...bi.map(C=>[C.x,C.y-.05,C.z+.25])],backHaze:{x:Xt.x,y:Xt.y,z:Ug+.12,w:Math.max(7,pt.w*1.45),h:Math.max(5.5,pt.h*1.15)},mobile:u,reduce:c,glowTex:on}),or=Am(bt,{mobile:u}),mi=Rg.default.createLighting({reduce:c}),zg=new Kt("#ffb45e"),gl=new Kt,Bg=Math.min(W.w*.3,pt.w/2+7),kg=A(W.setback+Math.min(W.d-2,pt.at[2]-W.setback+pt.d/2+1.4)),vl=-99,Rr=99,hh=0,yn=1,Nd=1,gi=!1,fh=null,dh=-1,ph=u?1:2,ds=0,kn=ph,ar=null,Lo=!1;function Fd(C){let B=wm(Z,C&&C.length?C:["#02b4f5","#f8fafc"]);rt.uniforms.uMono.value=new Set(B.map(ct=>ct.toLowerCase())).size<2?1:0,Ns.setColors(B)}Fd(["#02b4f5","#f8fafc"]);function Gg(C){let B=c?0:C*2,ct=B-Math.floor(B);return{t:C,swing:B,amp:.42,hit:c?0:Math.exp(-ct*3.2),raise:.35,colIdx:Math.floor(B/2),bright:1,clap:0,clapPulse:0,jump:0}}let Hg=new Kt("#fff3e2"),Vg=new Kt("#7f93d8"),Wg=new Kt("#a89f92"),Xg=new Kt("#1d202b"),Yg=new Kt(qt.open?"#090f1d":"#15161a"),qg=new Kt("#020308"),Kg=new Kt("#c8b078"),Zg=new Kt("#f5c86b"),$g=new Kt("#247a58"),Jg=new Kt("#34e09e"),jg=new Kt("#ff6b2b"),Ud=new Kt("#101c32"),vi=new Kt,Od=new Kt,Qg=new Kt,qe={active:!1,c1:new Kt("#02b4f5"),c2:new Kt("#5fd4ff"),hex1:null,hex2:null,luma:.6,vivid:!1},xl={},yl={};function tv(C,B,ct){if(!C){qe.active=!1,qe.vivid=!1,qe.hex1=qe.hex2=null,pe.uVidMix.value=0,it.uVidMix.value=0;return}qe.active=!0,qe.c1.setRGB(C[0],C[1],C[2]),B?qe.c2.setRGB(B[0],B[1],B[2]):qe.c2.copy(qe.c1),qe.luma=An.clamp(ct??.6,0,1),qe.c1.getHSL(xl),qe.c2.getHSL(yl);let ot=yl.l>xl.l?qe.c2:qe.c1,At=yl.l>xl.l?yl:xl;qe.vivid=At.s>.52&&At.l>.24&&qe.luma>.24,qe.hex1="#"+ot.getHexString(),qe.hex2="#"+(ot===qe.c2?qe.c1:qe.c2).getHexString(),pe.uVidCol.value.copy(ot),pe.uVidMix.value=1,pe.uVidLuma.value=qe.luma,it.uVidCol.value.copy(ot),it.uVidMix.value=1,it.uVidLuma.value=qe.luma}function ev(C,B){yn+=(Nd-yn)*Math.min(1,B*(c?60:2.5)),Ht.intensity=.18+2.1*yn,Ht.color.copy(Vg).lerp(Hg,yn),Ht.groundColor.copy(Xg).lerp(Wg,yn),_e&&_e.lightsMat&&(_e.lightsMat.opacity=.05+.87*yn),ye&&ye.color.setScalar(.1+.9*yn),wt&&(wt.color.copy(Zg).lerp(Kg,yn),wt.opacity=.72-.47*yn),Wt&&Wt.color.copy(Jg).lerp($g,yn),Z.uHouse.value=yn,se.intensity=1.4*yn,ht.background.copy(qg).lerp(Yg,yn),ht.fog.color.copy(ht.background);let ct=.32+.68*yn;if(he.color.copy(oe).multiplyScalar(ct),be.color.copy(ge).multiplyScalar(ct),Ls.color.copy(ae).multiplyScalar(ct),mt){let ke=dh<0?1:Math.min(1,(C-dh)/900),In=gi&&!c&&ke<1?ke<.35?Math.floor(ke*26)%2?.85:.12:.35+.65*(ke-.35)/.65:.22+.78*(1-yn),si=gi&&ke>=1?Math.max(In,1-yn*.78):In;mt.art.uniforms&&mt.art.uniforms.uLvl?mt.art.uniforms.uLvl.value=si:mt.art.color&&mt.art.color.setScalar(si),Mt.setLevel(si)}if(Os>=0&&_h(B),xh.visible=!(Pn==="over"&&Ft!=="level"&&!gi),Ve.visible=Uo.visible=gi||yn<.98,!Ve.visible){Bt.color.set("#7cc8ff"),Bt.intensity=.45,Yt.color.set("#5fd4ff"),Yt.intensity=14,Io.intensity=0,Q.value.set("#5fd4ff"),Zt.emissive.copy(Ud),Zt.emissiveIntensity=.24,R.uniforms.uCol.value.set("#7cc8ff"),R.uniforms.uI.value=.22,Ke.material.color.set("#5fd4ff"),Ke.material.opacity=.45,Ke.position.set(0,.95,-.18),Rn.reset();let ke=.055*(.4+.6*Mt.level());for(let In of St)In.mat.color.set("#3898e8"),In.mat.opacity=ke;Cr.update(B,gi,null,yn),Ni.update(B,!1,null,{house:yn,mode:Pn,cmp:gn,pr:lt}),ar=null,ds=0,mi.reset(),Z.uWarmHeat.value=0,Z.uStrobeK.value=0,Z.uBlackout.value=0,Z.uHdr.value=0,Lo&&Pn==="seat"&&fn&&!Gn&&!ui&&(Lo=!1,ks()),Pn!=="ado"&&(Jn.visible=!0,Ke.visible=!0),Mt.update(C,B,null,!1);return}let ot=C/1e3,At=fh&&fh(ot)||Gg(ot);ar=At,Tm(Z,At),Mt.update(C,B,At,gi),At.fire?(vl=At.t,Rr=.02,ds=Math.max(ds,.95)):vl>At.t+.5?(vl=-99,Rr=99):Rr<3&&(Rr+=B),ds=Math.max(0,ds-B*1.9),hh=At.t,lh.visible=Um(Z,Rr);let Pt=qe.active?{active:!0,c1:qe.hex1,c2:qe.hex2,luma:qe.luma,vivid:qe.vivid}:null,Ut=mi.step(At,Mt.currentSeg(),Z.uFireK.value,B,Pt);Cr.update(B,gi,At,yn,Ut.laserGain,Ut),Ni.update(B,gi,At,{house:yn,mode:Pn,cmp:gn,pr:lt,light:Ut}),rt.uniforms.uBarMode.value=Ut.barMode||0,rt.uniforms.uBarAccent.value.set(Ut.c2||"#eef6ff");for(let ke of et.list){let In=Ut.solo<0&&ke.role==="guitar"||Ut.solo>0&&ke.role==="bass";ke.mesh.material.uniforms.uRim.value=In?1.45:ke.baseRim}if(Pn!=="ado"){let ke=!Cr.isRoam();Jn.visible=ke,Ke.visible=ke}let ue=Z.uFireK.value,Re=At.hit||0,Ge=At.raise||0,Ue=qe.active?.8+Math.min(.38,qe.luma*.68):1;vi.copy(Z.uC1.value),Ut.c1?(Od.set(Ut.c1),vi.copy(Od),qe.active&&vi.lerp(qe.c2,.2)):qe.active&&vi.lerp(qe.c2,.45),vi.lerp(jg,ue*.78),Q.value.copy(vi);let Pe=1-yn,_n=Ut.blackout?.12:.42+Ut.energy,Qe=Ut.blinderThermal;Z.uStageCol.value.copy(vi),Z.uWarmHeat.value=Qe,Z.uBeamSweep.value=Ut.sweep,Z.uStrobeK.value=Ut.strobe,Z.uBlackout.value=Ut.blackout,gl.copy(vi).lerp(zg,Math.min(.82,Qe*1.15)),Ht.groundColor.lerp(gl,Pe*(.24+Re*.14+ue*.32)*Math.min(1,_n)),Ht.color.lerp(gl,Pe*(.16+Re*.1+ue*.22+Qe*.2)*Math.min(1.2,_n)),Ht.intensity+=Pe*((Re*.08+Ge*.05+ue*.14)*Ue*_n+Qe*.12),Bt.color.copy(vi),Bt.intensity=(.95+Re*.95+Ge*.55+ue*1.4)*Ue*_n,Yt.color.copy(vi),Yt.intensity=(18+Re*18+Ge*10+ue*28)*Ue*_n,Io.color.copy(gl),Io.intensity=Pe*((11+Re*12+Ge*7+ue*22)*Ue*_n+Qe*34+Ut.strobe*14),Zt.emissive.copy(Ud).lerp(vi,.55+Re*.35+ue*.4),Zt.emissiveIntensity=(.42+Re*.45+Ge*.22+ue*.75)*Ue*_n,Ut.c2||Ut.c1?R.uniforms.uCol.value.copy(Qg.set(Ut.c2||Ut.c1)):R.uniforms.uCol.value.copy(qe.active?qe.c2:vi),R.uniforms.uI.value=Ut.cageCone*(.85+Re*.35+ue*.4)*Ue,Ke.material.color.copy(vi),Ke.material.opacity=(.12+Ut.back*.62+Re*.2+ue*.3)*Math.min(1.25,Ue)*(Ut.blackout?.2:1);let ln=Mt.level();for(let ke of St)ke.mat.color.copy(ke.isMain&&qe.active?qe.c1:vi),ke.mat.opacity=((ke.isMain?.24:.28)*ln+Re*.14+Ge*.07+ue*.12)*Ue;if(Rn.update(ot,At,gi),!c){let ke=Math.sin(At.swing*Math.PI*.5)*(.045+Ge*.04),In=Re*.026+(At.jump||0)*Math.abs(Math.sin(At.swing*Math.PI))*.14;Ke.position.set(ke,.95+In,-.18)}Ns.update(At,{light:Ut,dt:B,floorY:0,decks:uh,apex:Og,roofY:qt.open?null:Me,roofBounds:Dd,follow:(ke,In,si)=>Ut.solo<0&&et.guitar?si.set(et.guitar.x+Math.sin(In.t*.4+ke.userData.ph)*.5,W.h+1,et.guitar.z):Ut.solo>0&&et.bass?si.set(et.bass.x+Math.sin(In.t*.4+ke.userData.ph)*.5,W.h+1,et.bass.z):si.set((ke.userData.i?1:-1)*Bg+Math.sin(In.t*.21+ke.userData.ph)*1.2,W.h+.9,kg+Math.sin(In.t*.17+ke.userData.ph)*.6)})}let mh=1280,Do=new Se({color:0,transparent:!1,opacity:0,blending:As,fog:!1}),No="art",ni=null,Fs=null,gh=0,Us=null,zd=new Le,Bd=new Le,kd=new Le,nv=new Le,Gd=new Y;function iv(){ni||(ni=document.createElement("div"),ni.className="venue-css3d",ni.setAttribute("aria-hidden","true"),Object.assign(ni.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(ni,bt.domElement))}function sv(C,B={}){if(!mt)return;let{sc:ct,mesh:ot}=mt;if(Fs&&(Fs.remove(),Fs=null),No=C,C==="video"&&B.el){iv();let At=B.el;gh=Math.round(mh*ct.h/ct.w),Object.assign(At.style,{position:"absolute",left:"0",top:"0",width:mh+"px",height:gh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),ni.appendChild(At),Fs=At,ot.material=Do,ni.hidden=!1}else ni&&(ni.hidden=!0),C==="lyrics"?(Us||(Us=mw(ct.w/ct.h)),Us.draw(B),ot.material=Us.material):ot.material=mt.art}function rv(){let{sc:C,mesh:B}=mt,ct=i.clientWidth,ot=i.clientHeight;B.updateMatrixWorld(),q.updateMatrixWorld(),Gd.setFromMatrixPosition(q.matrixWorld).applyMatrix4(nv.copy(B.matrixWorld).invert());let At=Gd.z>.05;if(B.material=At?Do:mt.art,!At||!ct||!ot){Fs.style.visibility="hidden";return}zd.set(C.w/mh,0,0,-C.w/2,0,-C.h/gh,0,C.h/2,0,0,1,0,0,0,0,1),kd.set(ct/2,0,0,ct/2,0,-ot/2,0,ot/2,0,0,1,0,0,0,0,1),Bd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse).multiply(B.matrixWorld).multiply(zd).premultiply(kd);let Pt=Bd.elements;Pt[2]=0,Pt[6]=0,Pt[10]=1,Pt[14]=0,Fs.style.transform="matrix3d("+Pt.map(Ut=>+Ut.toPrecision(9)).join(",")+")",Fs.style.visibility="visible"}function ov(C){No==="lyrics"&&Us&&Us.draw(C)}let Yi=[];for(let C=0;C<n.length;C++)x.has(n[C].block)||Yi.push(C);let vh=u?6e3:3e4,Hd=u?14:22,Vd=Hd*Hd,av=u?16:36,Fo=Math.min(vh,Yi.length),qi=pd({aBase:3,aSeed:4,aMeta:2},Fo),Pr=pd({aSeed:4},Fo);Pr.setAttribute("aBase",qi.attributes.aBase),Pr.setAttribute("aMeta",qi.attributes.aMeta);let xh=new Qt(qi,Xm(Z,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),Uo=new Qt(Pr,Ym(Z,{billboard:!0,near:[.45,.95]}));xh.frustumCulled=Uo.frustumCulled=!1,Uo.renderOrder=2,Uo.visible=!1,ht.add(xh,Uo);let Ir=C=>{let B=Math.imul(C^2654435769,2246822507);return B^=B>>>13,B=Math.imul(B,3266489909),B^=B>>>16,(B>>>0)/4294967296};Yi.sort((C,B)=>Ir(C*7+5)-Ir(B*7+5));let yh=0,Os=-1,Wd=!1,Oo=null,lv=7e3;function _h(C=0){let B=yh;if(Os>=0&&!c&&!gi){Os+=Math.max(0,C)*1e3;let ct=Math.min(1,Os/lv);B=Math.round(yh*(1-Math.pow(1-ct,2))),ct>=1&&(Os=-1)}else Os=-1;qi.instanceCount=Pr.instanceCount=B}function cv(C,B){let ct=Z.uSkipA.value,ot=Z.uSkipB.value;C?(ct[0]=C.x,ct[1]=C.y,ct[2]=C.z):ct[0]=ct[1]=ct[2]=1e9,B?(ot[0]=B.x,ot[1]=B.y,ot[2]=B.z):ot[0]=ot[1]=ot[2]=1e9}function _l(C,B){cv(C,B);let ct=Yi.length>vh;if(Wd){if(!ct||!C&&!Oo)return;if(C&&Oo){let Qe=C.x-Oo[0],ln=C.z-Oo[1];if(Qe*Qe+ln*ln<av)return}}Wd=!0,Oo=C?[C.x,C.z]:null;let ot=qi.attributes.aBase.array,At=qi.attributes.aSeed.array,Pt=qi.attributes.aMeta.array,Ut=Pr.attributes.aSeed.array,Re=Math.max(.05,(vh-(u?600:2800))/Math.max(1,Yi.length)),Ge=C?C.x:0,Ue=C?C.z:0,Pe=0,_n=(Qe,ln)=>{let ke=r?r[Qe]:1.65,In=ke/1.65,si=Ir(Qe*3+1),Rh=Ir(Qe*3+2),lp=ln.row+ln.num,cp=Pe*2,Ph=Pe*3,Gs=Pe*4;ot[Ph]=ln.x,ot[Ph+1]=ln.y,ot[Ph+2]=ln.z,Pt[cp]=ln.yaw,Pt[cp+1]=ke,At[Gs]=si,At[Gs+1]=lp,At[Gs+2]=Rh,At[Gs+3]=In,Ut[Gs]=si,Ut[Gs+1]=lp,Ut[Gs+2]=Rh,Ut[Gs+3]=.7+Rh*.2,Pe++};if(ct&&C){for(let Qe=0;Qe<Yi.length&&Pe<Fo;Qe++){let ln=Yi[Qe],ke=n[ln],In=ke.x-Ge,si=ke.z-Ue;In*In+si*si<Vd&&_n(ln,ke)}for(let Qe=0;Qe<Yi.length&&Pe<Fo;Qe++){let ln=Yi[Qe],ke=n[ln],In=ke.x-Ge,si=ke.z-Ue;In*In+si*si<Vd||Ir(ln)<Re&&_n(ln,ke)}}else for(let Qe=0;Qe<Yi.length&&Pe<Fo;Qe++){let ln=Yi[Qe],ke=n[ln];ct&&Ir(ln)>=Re||_n(ln,ke)}yh=Pe,_h(0),qi.attributes.aBase.needsUpdate=!0,qi.attributes.aSeed.needsUpdate=!0,qi.attributes.aMeta.needsUpdate=!0,Pr.attributes.aSeed.needsUpdate=!0}p&&(Os=0);let Si=new en,Xd=new Qt(new sn(.25,.25,30,12,1,!0),new Se({color:"#f59e0b",transparent:!0,opacity:.35,blending:Tn,depthWrite:!1,toneMapped:!1}));Xd.position.y=15,Si.add(Xd);let Yd=new Qt(new sn(.9,.9,.06,24),new Se({color:"#f59e0b",toneMapped:!1}));Yd.position.y=.05,Si.add(Yd),Si.visible=!1,ht.add(Si);let gn=null,ss=new Hn(50,1,.2,500*G),lr=Si.clone(!0);lr.traverse(C=>{C.material&&(C.material=C.material.clone(),C.material.color.set("#5fd4ff"))}),lr.traverse(C=>C.layers.set(1)),q.layers.enable(1),q.layers.enable(2),ss.layers.enable(2),q.layers.enable(4),ss.layers.enable(4),ht.add(lr);let zo=()=>i.clientHeight>i.clientWidth*1.05,ii=new Vu(q,bt.domElement);ii.target.copy(tt),ii.enableDamping=!0,ii.dampingFactor=.08,ii.minDistance=12,ii.maxDistance=170*G,ii.maxPolarAngle=Math.PI/2-.04,ii.update();let Pn="over",fn=null,cr=-1,Lr=1.55,ur=0,zs=0,wi=sr,Ml=0,Gn=null,ps=new Y(...s.cage),Mh=Xt.clone().add(new Y(0,Ag,0)),qd=80,bh=()=>Pn==="ado"?Mh.clone():new Y(fn.x,fn.y+Lr,fn.z),Bs=()=>Pn==="seat"||Pn==="ado",hr=()=>Pn==="ado"?qd:sr,bl=()=>Bs()?+(hr()/wi).toFixed(2):1,ms=null,uv=()=>{let C=(gn&&!zo()?i.clientWidth/2:i.clientWidth)*ms.mm;return An.clamp(An.radToDeg(2*Math.atan(C/2/ms.dist)),3,hr())},Sh=()=>{ms&&(ms=null,Sl=null)},Sl=null;function Fi(){ms&&Bs()&&(wi=uv());let C=q.aspect||1,B=Bs()?wi:62;q.near=Pn==="over"?1.5:.2,q.fov=Math.min(80,An.radToDeg(2*Math.atan(Math.tan(An.degToRad(B)/2)/C))),q.updateProjectionMatrix();let ct=bl();S&&ct!==Sl&&(Sl=ct,S(ct,!!ms))}function hv(){return new Y(Math.sin(ur)*Math.cos(zs),Math.sin(zs),Math.cos(ur)*Math.cos(zs))}function wl(C){let B=C.clone().sub(q.position);ur=Math.atan2(B.x,B.z),zs=Math.atan2(B.y,Math.hypot(B.x,B.z))}let fv=C=>Math.atan2(Math.sin(C),Math.cos(C));function Tl(){let C=fv(ur-Ml),B=An.degToRad(150);ur=Ml+An.clamp(C,-B,B),zs=An.clamp(zs,-An.degToRad(60),An.degToRad(60))}function ks(C=0,B=0,ct=0){let ot=bh();C&&(ot.y+=C),q.position.copy(ot);let At=ur+B,Pt=zs+ct;q.lookAt(ot.x+Math.sin(At)*Math.cos(Pt),ot.y+Math.sin(Pt),ot.z+Math.cos(At)*Math.cos(Pt))}function wh(C,B,ct){let ot=q.position.clone(),At=q.position.clone().add(q.getWorldDirection(new Y).multiplyScalar(20));if(c){q.position.copy(C),q.lookAt(B),ct();return}let Pt=ot.clone().lerp(C,.5),Ut=new Y(Pt.x*.5,Math.max(ot.y,C.y)+Math.min(30,ot.distanceTo(C)*.35),Pt.z*.5);Gn={t0:performance.now(),dur:1200,fromPos:ot,toPos:C,fromLook:At,toLook:B,ctrl:Ut,done:ct}}function dv(C){let B=Math.min(1,(C-Gn.t0)/Gn.dur),ct=B<.5?4*B*B*B:1-Math.pow(-2*B+2,3)/2,ot=Gn.fromPos.clone().lerp(Gn.ctrl,ct),At=Gn.ctrl.clone().lerp(Gn.toPos,ct);if(q.position.copy(ot.lerp(At,ct)),q.lookAt(Gn.fromLook.clone().lerp(Gn.toLook,ct)),B>=1){let Pt=Gn.done;Gn=null,Pt()}}function Al(C){Jn.visible=C,Ke.visible=C,st.visible=C}function pv(C={}){ui=null,Pn="ado",Bo(!1),ii.enabled=!1,Dt.visible=!1,J&&(J.visible=!0),It&&It.mesh&&(It.mesh.visible=!0),Si.visible=!!fn,Al(!1),Ml=0,wi=qd;let B=fn?new Y(fn.x,fn.y+1,fn.z):new Y(0,6,z),ct=()=>{q.position.copy(Mh),wl(B),Tl(),ks(),Fi()};C.fly?wh(Mh,B,ct):ct()}let ui=null;function mv(C,B,ct){let ot=C.map(Ut=>new Y(Ut.at[0],Ut.at[1]+B,Ut.at[2])),At=[0];for(let Ut=1;Ut<ot.length;Ut++)At.push(At[Ut-1]+ot[Ut].distanceTo(ot[Ut-1]));let Pt=At[At.length-1];Pn="walk",Bo(!1),Gn=null,ii.enabled=!1,Dt.visible=!1,J&&(J.visible=!0),It&&It.mesh&&(It.mesh.visible=!0),Si.visible=!0,Al(!0),wi=sr,Fi(),ui={P:ot,cum:At,L:Pt,t0:performance.now(),speed:Math.max(3,Pt/14),done:ct,look:null},Zd(ui.t0)}function Kd(C){let{P:B,cum:ct}=ui,ot=1;for(;ot<B.length-1&&ct[ot]<C;)ot++;let At=ct[ot]>ct[ot-1]?(C-ct[ot-1])/(ct[ot]-ct[ot-1]):1;return B[ot-1].clone().lerp(B[ot],An.clamp(At,0,1))}function Zd(C){let B=ui,ct;if(c){let ue=Math.min(B.P.length-1,Math.floor((C-B.t0)/1200));ct=B.cum[ue]}else ct=Math.min(B.L,(C-B.t0)/1e3*B.speed);let ot=Kd(ct),At=Kd(Math.min(B.L,ct+5)).setY(ot.y),Pt=An.clamp(1-(B.L-ct)/6,0,1),Ut=At.distanceTo(ot)<.3?ps.clone():At.lerp(ps,Pt*Pt);B.look=B.look?B.look.lerp(Ut,c?1:.12):Ut,q.position.copy(ot),q.lookAt(B.look),ct>=B.L&&(!c||C-B.t0>=1200*B.P.length)&&$d()}function $d(){let C=ui&&ui.done;ui=null,El({fly:!1}),C&&C()}function El(C={}){ui=null,Al(!0),Pn="seat",Bo(!1),ii.enabled=!1,Dt.visible=!1,J&&(J.visible=!0),It&&It.mesh&&(It.mesh.visible=!0),Si.visible=!1,Ml=fn.yaw;let B=bh(),ct=()=>{q.position.copy(B),wl(ps),Tl(),ks(),Fi()};wi=sr,C.fly?wh(B,ps,ct):ct()}function gv(C={}){ui=null,Al(!0),Pn="over",Bo(!0),Rt(),Dt.visible=!0,J&&(J.visible=!1),It&&It.mesh&&(It.mesh.visible=!1),Si.visible=!!fn,Fi();let B=vt.clone(),ct=tt.clone();if(fn){let At=new Y(fn.x,fn.y,fn.z),Pt=new Y(fn.x-ps.x,0,fn.z-ps.z).normalize();B=At.clone().add(Pt.multiplyScalar(22)).add(new Y(0,24,0)),ct=At.clone().lerp(ps,.45)}let ot=()=>{q.position.copy(B),ii.target.copy(ct),ii.enabled=!0,ii.update()};C.fly?(ii.enabled=!1,wh(B,ct,ot)):ot()}let Jd=new Kt("#ffffff");function jd(C){if(cr>=0&&H[cr]){let B=H[cr];B.mesh.setColorAt(B.localIdx,Lt[cr]||at[cr]),B.mesh.instanceColor.needsUpdate=!0}if(cr=C,C>=0&&H[C]){let B=H[C];B.mesh.setColorAt(B.localIdx,Ft==="level"?Cg:Jd),B.mesh.instanceColor.needsUpdate=!0}}function Bo(C){Ft==="level"&&Qd(C||!xt?at:Et=Et||vv())}function vv(){let C=new Map;return n.map((B,ct)=>{let ot=xt(B);if(!ot)return at[ct];let At=x.has(B.block),Pt=At?ot+"|b":ot;return C.has(Pt)||C.set(Pt,new Kt(ot).multiplyScalar(At?.45:1)),C.get(Pt)})}function Qd(C){if(C!==Lt){Lt=C;for(let B=0;B<n.length;B++){let{mesh:ct,localIdx:ot}=H[B];ct.setColorAt(ot,B===cr?Ft==="level"?Cg:Jd:C[B])}for(let B of w)B.instanceColor.needsUpdate=!0}}function xv(C,B){Ft=B?C||"custom":"level",B?Qd(B.map((ct,ot)=>ct?new Kt(ct):at[ot])):Bo(Pn==="over")}let xi=bt.domElement,Ki=new Map,Zi=null,Cl=0,tp=sr,ko=!1;xi.addEventListener("pointerdown",C=>{if(ui){$d();return}if(Ki.set(C.pointerId,{x:C.clientX,y:C.clientY}),Ki.size===1&&!ko)Zi={x:C.clientX,y:C.clientY,t:performance.now(),moved:!1};else if(Ki.size>=2){ko=!0,Zi&&(Zi.moved=!0);let[B,ct]=[...Ki.values()];Cl=Math.hypot(B.x-ct.x,B.y-ct.y),tp=wi}Bs()&&xi.setPointerCapture(C.pointerId)}),xi.addEventListener("pointermove",C=>{let B=Ki.get(C.pointerId);if(!B)return;let ct=C.clientX-B.x,ot=C.clientY-B.y;if(B.x=C.clientX,B.y=C.clientY,Zi&&Math.hypot(C.clientX-Zi.x,C.clientY-Zi.y)>6&&(Zi.moved=!0),!Bs()||Gn)return;if(Ki.size===2){ko=!0;let[Pt,Ut]=[...Ki.values()],ue=Math.hypot(Pt.x-Ut.x,Pt.y-Ut.y);Cl>0&&ue>0&&(Sh(),wi=An.clamp(tp*Cl/ue,sh,hr()),Fi());return}let At=An.degToRad(q.fov)/(gn&&zo()?xi.clientHeight/2:xi.clientHeight);ur+=ct*At,zs+=ot*At,Tl(),ks()});let ep=C=>{Ki.delete(C.pointerId),Ki.size<2&&(Cl=0),!ko&&Ki.size===0&&Zi&&!Zi.moved&&performance.now()-Zi.t<500&&C.type==="pointerup"&&yv(C),Ki.size||(Zi=null,ko=!1)};xi.addEventListener("pointerup",ep),xi.addEventListener("pointercancel",ep),xi.addEventListener("wheel",C=>{Bs()&&(C.preventDefault(),Sh(),wi=An.clamp(wi*Math.exp(C.deltaY*.0015),sh,hr()),Fi())},{passive:!1});let Th=new Ia,np=new ie;Th.layers.enable(4);function yv(C){let B=xi.getBoundingClientRect(),ct=(C.clientX-B.left)/B.width,ot=(C.clientY-B.top)/B.height;if(gn)if(zo()){if(ot>.5)return;ot*=2}else{if(ct>.5)return;ct*=2}np.set(ct*2-1,-ot*2+1),Th.setFromCamera(np,q);let At=Th.intersectObjects(w,!1)[0],Pt=At&&At.instanceId!=null?At.object.userData.globalIndices[At.instanceId]:-1;Pt>=0&&b&&b(n[Pt])}function _v(){let C=i.clientWidth,B=i.clientHeight;return zo()?{a:[0,B/2,C,B/2],b:[0,0,C,B/2]}:{a:[0,0,C/2,B],b:[C/2,0,C/2,B]}}function Mv(){let{a:C,b:B}=_v();bt.setScissorTest(!0),q.aspect=C[2]/C[3],Fi(),bt.setViewport(...C),bt.setScissor(...C),bt.render(ht,q),ss.aspect=B[2]/B[3],ss.fov=Math.min(80,An.radToDeg(2*Math.atan(Math.tan(An.degToRad(sr)/2)/ss.aspect))),ss.updateProjectionMatrix(),bt.setViewport(...B),bt.setScissor(...B),bt.render(ht,ss),bt.setScissorTest(!1),bt.setViewport(0,0,i.clientWidth,i.clientHeight)}function Rl(){gn&&(ss.position.set(gn.seat.x,gn.seat.y+Lr,gn.seat.z),ss.lookAt(ps))}function fr(){let C=i.clientWidth,B=i.clientHeight;!C||!B||(bt.setSize(C,B,!1),or.resize(Math.round(C*lt),Math.round(B*lt)),q.aspect=C/B,Fi())}let ip=new ResizeObserver(fr);ip.observe(i),fr();let Ah=!1,Pl=!1,Il=!1,Ll=!0,$i=0,Eh=0,Ch=0,Dl=0,Nl=90,Go=performance.now(),sp=new IntersectionObserver(C=>{Ll=C[0].isIntersecting,Ll&&!$i&&Ho()});sp.observe(i);function Ho(){if($i=0,!Ah||Pl||Il||!Ll||document.hidden)return;let C=performance.now(),B=C-Go;if(Go=C,ev(C,Math.min(.1,Math.max(0,B)/1e3)),Gn)dv(C);else if(ui)Zd(C);else if(Pn==="over")ii.update();else if(Pn==="seat"&&fn&&gi&&!c&&ar){let ct=C/1e3,ot=ar.hit||0,At=ar.raise||0,Pt=Ni.getCamOffset(),Ut=Math.sin(ct*1.15)*.0022+Math.sin(ct*2.7)*9e-4,ue=Math.sin(ct*1.75)*.014+ot*.012+(ar.jump||0)*Math.abs(Math.sin(ar.swing*Math.PI))*.045+Pt.dy,Re=ds>.01?ds*ds:0,Ge=Ut+(Re?Math.sin(ct*48)*.009*Re:0)+Pt.dYaw,Ue=Math.cos(ct*.92)*.0016+ot*.0018*(.5+At*.5)+(Re?Math.cos(ct*54)*.008*Re:0)+Pt.dPitch;ks(ue,Ge,Ue),Lo=!0}else Lo&&Pn==="seat"&&fn&&!Gn&&!ui&&(Lo=!1,ks());if(Si.visible){let ct=Ni.cheerEnergy(),ot=1+ct*.45;Si.scale.set(ot,1+ct*.25,ot)}if(Z.uHdr.value=0,Mt.render(q,i.clientHeight*lt,Math.min(100,Math.max(0,B)),C),gn){let ct=No==="video"&&mt;ct&&(mt.mesh.material=mt.art),ni&&(ni.style.visibility="hidden"),Z.uHdr.value=0,Mv(),ct&&(mt.mesh.material=Do)}else{ni&&(ni.style.visibility=""),Fs&&rv();let ct=1-yn,ot=or.supported&&kn>0&&ct>=.04;Z.uHdr.value=ot?1:0,ot?or.render(ht,q,{tier:kn,showK:ct,energy:mi.state.energy,thermal:mi.state.blinderThermal,strobe:mi.state.strobe}):bt.render(ht,q)}if(Nl>0)Nl--;else if(B>0&&B<=250&&(Ch+=Math.min(100,B),++Eh===60)){let ct=Ch/Eh;ct>28?(Dl=0,lt>1.25?(lt=Math.max(1,lt-.25),bt.setPixelRatio(lt),fr()):ct>34&&kn>1?(kn=1,Ni.setTier(kn),Ns.setTier(kn)):ct>48&&kn>0&&(kn=0,Ni.setTier(kn),Ns.setTier(kn))):ct<24&&(kn<ph||lt<$)?++Dl>=2&&(Dl=0,kn<ph?(kn++,Ni.setTier(kn),Ns.setTier(kn)):lt<$&&(lt=Math.min($,lt+.25),bt.setPixelRatio(lt),fr())):Dl=0,Eh=0,Ch=0}$i=requestAnimationFrame(Ho)}let rp=()=>{!document.hidden&&!Il&&!$i&&(Go=performance.now(),Ho())};document.addEventListener("visibilitychange",rp);let op=C=>{C.preventDefault(),Il=!0,$i&&(cancelAnimationFrame($i),$i=0),M&&M(C)},ap=C=>{Il=!1,Go=performance.now(),fr(),T&&T(C),Ah&&!Pl&&Ll&&!document.hidden&&!$i&&Ho()};if(xi.addEventListener("webglcontextlost",op,!1),xi.addEventListener("webglcontextrestored",ap,!1),v&&(gn={seat:v},lr.visible=!0,lr.position.set(v.x,v.y,v.z)),m){fn=m,Lr=y,Z.uStand.value=g?1:0;let C=ft.has(m)?ft.get(m):n.indexOf(m);jd(C),_l(m,gn&&gn.seat),Mt.setSeat(m),Si.position.set(m.x,m.y,m.z),gn&&Rl(),El({fly:!1})}else Lr=y,Z.uStand.value=g?1:0,_l(null,gn&&gn.seat),gn&&Rl(),Rt(),Dt.visible=!0,J&&(J.visible=!1),It&&It.mesh&&(It.mesh.visible=!1);function bv(){return bt.getContext().isContextLost()||bt.info.programs.every(C=>C.isReady())}bt.compile(ht,q);let Sv=performance.now();return{ready:new Promise((C,B)=>{(function ct(){if(Pl){C(!1);return}if(!bv()&&performance.now()-Sv<15e3){setTimeout(ct,10);return}try{Ah=!0,Go=performance.now(),$i||Ho(),C(!0)}catch(ot){B(ot)}})()}),setSeat(C,B,ct={}){fn=C,Lr=B,Z.uStand.value=ct.stand??B>1.3?1:0,jd(ft.has(C)?ft.get(C):n.indexOf(C)),_l(C,gn&&gn.seat),Mt.setSeat(C),Si.position.set(C.x,C.y,C.z),El({fly:!!ct.fly})},setEye(C,B=C>1.3){if(Lr=C,Rl(),Z.uStand.value=B?1:0,Pn==="seat"&&fn&&!Gn){let ct=hv();q.position.copy(bh()),wl(q.position.clone().add(ct)),ks()}},setMode(C,B={}){C==="seat"&&fn?El(B):C==="over"?gv(B):C==="ado"&&pv(B)},getState(){return{mode:Pn,flying:!!Gn||!!ui,crowd:qi.instanceCount,compare:gn&&`${gn.seat.block}-${gn.seat.row}-${gn.seat.num}`,split:gn?zo()?"v":"h":null,cam2:gn?ss.position.toArray().map(C=>+C.toFixed(2)):null,seat:fn&&`${fn.block}-${fn.row}-${fn.num}`,camera:q.position.toArray().map(C=>+C.toFixed(2)),fov:+q.fov.toFixed(1),pixelRatio:lt,show:gi,house:+yn.toFixed(2),fire:Z.uFireK.value>0,screen:No,heat:Ft,venueFx:Cr.state(),immersion:Ni.state(),lighting:{cue:mi.state.cue,preset:mi.state.preset,thermal:+mi.state.blinderThermal.toFixed(2),laser:+mi.state.laserGain.toFixed(2),energy:+mi.state.energy.toFixed(2),blackout:mi.state.blackout,bloom:or.supported&&kn>0&&1-yn>=.04,...Ns.state()},draw:bt.info.render.calls,perf:{tier:kn,pixelRatio:lt},videoColor:qe.active,led:Mt.state(),sides:Mt.state().side.map(()=>+Mt.level().toFixed(2)),dir:q.getWorldDirection(new Y).toArray().map(C=>+C.toFixed(2))}},setShow(C,B){C&&!gi&&(dh=performance.now(),Os=-1,_h(0),Nl=Math.max(Nl,45)),gi=!!C,Nd=C?0:1,B!==void 0&&(fh=B)},setCompare(C){gn=C?{seat:C}:null,lr.visible=!!C,C&&(lr.position.set(C.x,C.y,C.z),Rl()),_l(fn,C),C||fr()},snapshot(C=1200){let B=bt.domElement;if(!B.width||!B.height)return null;let ct=No==="video"&&mt;ct&&(mt.mesh.material=mt.art);try{gn&&(q.aspect=i.clientWidth/i.clientHeight,Fi());let ot=1-yn;or.supported&&kn>0&&ot>=.04?(Z.uHdr.value=1,or.render(ht,q,{tier:kn,showK:ot,energy:mi.state.energy,thermal:mi.state.blinderThermal,strobe:mi.state.strobe})):(Z.uHdr.value=0,bt.render(ht,q));let At=Math.min(1,C/B.width),Pt=document.createElement("canvas");Pt.width=Math.round(B.width*At),Pt.height=Math.round(B.height*At);let Ut=Pt.getContext("2d");return Ut.fillStyle="#020308",Ut.fillRect(0,0,Pt.width,Pt.height),Ut.drawImage(B,0,0,Pt.width,Pt.height),Pt}finally{ct&&(mt.mesh.material=Do)}},zoom(C){return Sh(),Bs()?(wi=An.clamp(hr()/Math.max(1,C),sh,hr()),Fi(),bl()):1},zoomMax:()=>+(sr/sh).toFixed(2),lifeSize(C){return ms=C&&C.mm>0&&C.dist>0?{mm:C.mm,dist:C.dist}:null,!ms&&Bs()&&(wi=hr()),Sl=null,Fi(),bl()},isLife:()=>!!ms,getZoom:bl,walk(C,B,ct){fn&&C&&C.length>1&&mv(C,B,ct)},look(C){Pn!=="seat"||!fn||Gn||(wl(C==="screen"&&s.screen?new Y(...s.screen):ps),Tl(),wi=sr,ks(),Fi())},setPen:Fd,setVideoColor:tv,setHeat:xv,setRoam:C=>Cr.setRoam(C),setLedChart:C=>Mt.setChartMode(C),setScreen:sv,setScreenText:ov,setSideText:C=>Mt.setLine(C),setSideSong:C=>Mt.setSong(C),setSideInfo:C=>Mt.setInfo(C),fire(){vl=hh>0?hh:performance.now()/1e3,Rr=.02,ds=1,Cr.triggerWater(),Ni.launchConfetti()},cheer:(C,B)=>Ni.cheer(C,B),pump:()=>Ni.pump(),confetti:()=>Ni.launchConfetti(),resize:fr,dispose(){Pl=!0,cancelAnimationFrame($i),$i=0,document.removeEventListener("visibilitychange",rp),xi.removeEventListener("webglcontextlost",op),xi.removeEventListener("webglcontextrestored",ap),ip.disconnect(),sp.disconnect(),ii.dispose(),Mt.dispose(),or.dispose();let C=new Set,B=new Set,ct=new Set,ot=Pt=>{Pt&&Pt instanceof jn&&!ct.has(Pt)&&(ct.add(Pt),Pt.dispose())},At=Pt=>{if(!(!Pt||B.has(Pt))){B.add(Pt);for(let Ut of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])ot(Pt[Ut]);if(Pt.uniforms)for(let Ut of Object.values(Pt.uniforms))Ut&&Ut.value&&ot(Ut.value);Pt.dispose()}};ht.traverse(Pt=>{Pt.geometry&&!C.has(Pt.geometry)&&(C.add(Pt.geometry),Pt.geometry.dispose()),Array.isArray(Pt.material)?Pt.material.forEach(At):At(Pt.material)}),At(Do),mt&&At(mt.art),Us&&At(Us.material),ot(Tt),ot(Bn),ot(U),ot(on),ot(hn),bt.dispose(),xi.remove(),ni&&ni.remove()}}}function fs(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function fw(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=fs(r*s,o*s),c=s/2,u=s*(56/128),p=s*(104/128),f=new Float32Array(n*3),d=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let S=0;S<n;S++){let[M,T]=e[S],h=S%r,x=Math.floor(S/r),_=h*s+c,P=x*s+c,A=t&&t[M]||M;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(_,P,u,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let L=Math.round(s*(A.length>1?50:64)/128);l.font=`700 ${L}px system-ui, sans-serif`;let O=l.measureText(A).width;O>p&&(L=Math.floor(L*p/O),l.font=`700 ${L}px system-ui, sans-serif`),l.fillText(A,_,P+s*(4/128)),f[S*3]=T.x/T.n,f[S*3+1]=T.y+(T.floor?3:5),f[S*3+2]=T.z/T.n,d[S*3]=h,d[S*3+1]=x,d[S*3+2]=T.floor?2.6:4}let m=new vn(a),y=new ze(1,1),g=new Hi;g.index=y.index,g.setAttribute("position",y.getAttribute("position")),g.setAttribute("uv",y.getAttribute("uv")),g.setAttribute("aPos",new nn(f,3)),g.setAttribute("aCell",new nn(d,3)),g.instanceCount=n;let v=new Ce({uniforms:{uMap:{value:m},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),b=new Qt(g,v);return b.frustumCulled=!1,b.renderOrder=10,b}function dw(i,t=null){let n=Math.round(1024/i),[s,r]=fs(1024,n);r.clearRect(0,0,1024,n),r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(2,180,245,0.65)",r.shadowBlur=Math.round(n*.045),r.fillStyle="#f8fafc",r.font=`900 ${Math.round(n*.165)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36),r.shadowBlur=0;let o='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.056)}px ${o}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.5),r.font=`500 ${Math.round(n*.034)}px ${o}`,r.fillStyle="rgba(248,250,252,.78)",r.fillText(t.sub,1024/2,n*.58),r.strokeStyle="rgba(251,207,232,.52)",r.lineWidth=Math.max(2,n*.005);let l=n*.06,c=n*.11;for(let[u,p,f,d]of[[l,l,1,1],[1024-l,l,-1,1],[l,n-l,1,-1],[1024-l,n-l,-1,-1]])r.beginPath(),r.moveTo(u,p+d*c),r.lineTo(u,p),r.lineTo(u+f*c,p),r.stroke()}else r.font=`700 ${Math.round(n*.044)}px system-ui, sans-serif`,r.fillStyle="rgba(224,242,254,.88)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.49),r.strokeStyle="rgba(125,211,252,.45)",r.lineWidth=Math.max(2,n*.0035),r.beginPath(),r.moveTo(1024*.32,n*.55),r.lineTo(1024*.68,n*.55),r.stroke();let a=new vn(s);return a.colorSpace=an,a.anisotropy=4,a}function pw(i,t,e,n){return new Ce({uniforms:{...i,uLabel:{value:t},uAsp:{value:e},uLvl:{value:.22},uReduce:{value:n?1:0}},vertexShader:`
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
      }`})}function mw(i){let e=Math.round(1024/i),[n,s]=fs(1024,e),r=new vn(n);r.colorSpace=an,r.anisotropy=4;let o=new Se({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:u=[]}={}){let p=u&&u.length?u:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),p.slice(0,4).forEach((d,m,y)=>{let g=1024*(m+.5)/y.length,v=s.createRadialGradient(g,e*1.05,0,g,e*1.05,e*.9);v.addColorStop(0,d),v.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=v,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=p[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let f=Math.round(e*.11);for(s.font=`700 ${f}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;f>24&&s.measureText(l).width>1024*.9;)f-=4,s.font=`700 ${f}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function gw(){let[i,t]=fs(512,768);ww(t,256,36,704,"#020308");let e=new vn(i);return e.colorSpace=an,e}function vw(){let[i,t]=fs(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new vn(i);return n.colorSpace=an,n}function xw(){let i=[],t=[],e=(o,a,l,c,u,p)=>{i.push(...o,...a,...l,...o,...l,...c);for(let f of[u,u,p,u,p,p])t.push(f,f,f)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new mn;return r.setAttribute("position",new He(i,3)),r.setAttribute("color",new He(t,3)),r.computeVertexNormals(),r}function yw(){let[t,e]=fs(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new vn(t);return r.colorSpace=an,r}function _w(i){let[t,e]=fs(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new vn(t);return n.wrapS=zi,n.wrapT=zi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function Mw(){let[i,t]=fs(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new vn(i);return e.wrapS=e.wrapT=zi,e.colorSpace=an,e.anisotropy=4,e}function bw(){let[i,t]=fs(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new vn(i);return e.wrapS=e.wrapT=zi,e.colorSpace=an,e}function Sw(i){let[t,e]=fs(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new vn(t);return s.colorSpace=an,s}function ww(i,t,e,n,s){let r=n/100,o=l=>t+l*r,a=l=>e+l*r;i.fillStyle=s,i.strokeStyle=s,i.lineJoin="round",i.lineCap="round",i.beginPath(),i.ellipse(o(1),a(6.8),5*r,6.4*r,.08,0,Math.PI*2),i.fill(),i.fillRect(o(-2.4),a(11.8),5*r,5.2*r),i.beginPath(),i.moveTo(o(-4.2),a(3.6)),i.bezierCurveTo(o(-8.8),a(8.5),o(-10.5),a(18.5),o(-11.8),a(24.5)),i.lineTo(o(-4.5),a(24.5)),i.lineTo(o(4.2),a(19.5)),i.bezierCurveTo(o(6.2),a(13),o(6.8),a(6.5),o(4.2),a(2.4)),i.bezierCurveTo(o(1.2),a(-.4),o(-2.2),a(.4),o(-4.2),a(3.6)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-9.8),a(17.4)),i.lineTo(o(-3.5),a(15.6)),i.lineTo(o(3.8),a(15.6)),i.lineTo(o(9.4),a(17.6)),i.lineTo(o(8.6),a(35)),i.quadraticCurveTo(o(12.2),a(53),o(15.4),a(72)),i.quadraticCurveTo(o(0),a(73.6),o(-15.6),a(72.2)),i.quadraticCurveTo(o(-11.8),a(53),o(-8.8),a(35)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-10.5),a(70.5)),i.lineTo(o(-2.4),a(70.5)),i.lineTo(o(-4),a(94)),i.lineTo(o(-12.6),a(94.2)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(2.2),a(70.5)),i.lineTo(o(10),a(70.5)),i.lineTo(o(12.4),a(93.5)),i.lineTo(o(4.4),a(93.5)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(-12.2),a(93.5)),i.lineTo(o(-4.6),a(93.5)),i.lineTo(o(-3.2),a(98.2)),i.lineTo(o(-5.4),a(99.6)),i.lineTo(o(-13.2),a(99.4)),i.lineTo(o(-13),a(97)),i.closePath(),i.fill(),i.beginPath(),i.moveTo(o(4.6),a(93)),i.lineTo(o(11.8),a(93)),i.lineTo(o(15.6),a(98)),i.lineTo(o(14.8),a(99.6)),i.lineTo(o(9.4),a(99.5)),i.lineTo(o(8.2),a(97.4)),i.lineTo(o(6.8),a(97.4)),i.lineTo(o(6.4),a(99.6)),i.lineTo(o(4.2),a(99.6)),i.closePath(),i.fill(),i.lineWidth=4.2*r,i.beginPath(),i.moveTo(o(-9.2),a(19)),i.lineTo(o(-13.8),a(33.5)),i.lineTo(o(-8.8),a(43.5)),i.stroke(),i.beginPath(),i.moveTo(o(8.8),a(19)),i.lineTo(o(14.2),a(30.5)),i.lineTo(o(17.8),a(17.8)),i.stroke(),i.lineWidth=1.9*r,i.beginPath(),i.moveTo(o(20.6),a(15)),i.lineTo(o(10.6),a(14.4)),i.stroke(),i.beginPath(),i.arc(o(9.8),a(14.3),1.9*r,0,Math.PI*2),i.fill()}export{s5 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
