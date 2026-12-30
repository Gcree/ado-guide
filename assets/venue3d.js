var Lg=Object.create;var Ld=Object.defineProperty;var Dg=Object.getOwnPropertyDescriptor;var Ng=Object.getOwnPropertyNames;var Ug=Object.getPrototypeOf,Fg=Object.prototype.hasOwnProperty;var Dd=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Og=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ng(t))!Fg.call(i,s)&&s!==e&&Ld(i,s,{get:()=>t[s],enumerable:!(n=Dg(t,s))||n.enumerable});return i};var Nd=(i,t,e)=>(e=i!=null?Lg(Ug(i)):{},Og(t||!i||!i.__esModule?Ld(e,"default",{value:i,enumerable:!0}):e,i));var W0=Dd((V0,Tu)=>{(function(i,t){typeof Tu=="object"&&Tu.exports?Tu.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:V0,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0,phaser:.35,prism:.25,bar:2},intro:{lv:[.42,.56,.32,.86,.24,.12,.54],preset:"apex",spread:.66,gobo:.28,spin:.22,speed:.44,color:"whiteAccent",laser:.36,blind:0,phaser:.48,prism:.15,bar:2},calm:{lv:[.3,0,0,.55,.04,0,.44],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0,phaser:0,prism:0,bar:0},lyric:{lv:[.54,.22,.08,.78,.18,.14,.52],preset:"curtain",spread:.88,gobo:.24,spin:.2,speed:.42,color:"whiteAccent",laser:0,blind:0,phaser:.34,prism:0,bar:1},build:{lv:[.56,.54,.24,.88,.24,.1,.58],preset:"apex",spread:.58,gobo:.22,spin:.45,speed:.64,color:"primary",laser:.18,blind:0,phaser:.76,prism:.22,bar:2},chart:{lv:[.66,.82,.62,.74,.56,.22,.5],preset:"chase",spread:.62,gobo:.2,spin:.65,speed:.84,color:"splitLR",laser:.68,blind:0,phaser:.86,prism:.36,bar:1},gap:{lv:[.42,.8,.42,.72,.58,.24,.46],preset:"xcross",spread:.58,gobo:.35,spin:.72,speed:.74,color:"dual",laser:.78,blind:0,phaser:.65,prism:.78,bar:2},sing:{lv:[.82,.78,.56,.88,.58,.42,.6],preset:"fanout",spread:1,gobo:.32,spin:.4,speed:.58,color:"whiteAccent",laser:.55,blind:.52,phaser:.56,prism:.38,bar:2},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72,phaser:.88,prism:.86,bar:3},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4,phaser:.2,prism:.15,bar:0},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0,phaser:0,prism:0,bar:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0,phaser:.65,prism:.35,bar:2},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52,phaser:.45,prism:.2,bar:2},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"razor",spread:.44,gobo:.2,spin:.28,speed:.52,color:"primary",laser:.4,blind:0,phaser:.78,prism:.15,bar:1,sparse:.55},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"lattice",spread:.56,gobo:.32,spin:.78,speed:.76,color:"splitLR",laser:.86,blind:.24,phaser:.82,prism:.82,bar:3}],n={anobando:[{t0:0,cue:"intro",lv:[.68,.56,.48,.94,.22,.12,.58],preset:"apex",spread:.48,gobo:.12,spin:.2,speed:.45,color:"whiteAccent",c1:"#ff1624",c2:"#f0f7ff",laser:.45,laserCol:"#eef6ff",blind:.18,phaser:.5,prism:0,bar:2},{t0:9.5,cue:"blackout",lv:[0,0,0,.08,0,0,.12],preset:"standby",spread:.4,gobo:0,spin:0,speed:.1,color:"primary",c1:"#c8101c",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:13.8,cue:"lyric",lv:[.22,.62,.46,.72,.14,.16,.42],preset:"razor",spread:.36,gobo:.08,spin:.18,speed:.58,color:"dual",c1:"#ff1624",c2:"#cbe8ff",laser:0,blind:0,sparse:.78,phaser:.72,prism:0,bar:1},{t0:35.2,cue:"build",lv:[.5,.58,.76,.92,.26,.14,.62],preset:"apex",spread:.46,gobo:.15,spin:.45,speed:.72,color:"dual",c1:"#ff1810",c2:"#ff8c2e",laser:0,blind:.28,phaser:.85,prism:.2,bar:2},{t0:41.5,cue:"blackout",lv:[0,0,0,.06,0,0,.08],preset:"standby",spread:.38,gobo:0,spin:0,speed:.1,color:"primary",c1:"#ff1420",c2:"#f0f7ff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:43.2,cue:"climax",lv:[.84,.92,.74,.98,.82,.32,.66],preset:"lattice",spread:.42,gobo:.18,spin:.65,speed:.92,color:"whiteAccent",c1:"#ff1224",c2:"#f2f8ff",laser:.96,laserCol:"#dceeff",blind:.36,flash:1,strobe:"bar",phaser:.82,prism:.45,bar:2},{t0:57.5,cue:"climax",lv:[.92,.96,.82,1,.88,.36,.72],preset:"lattice",spread:.46,gobo:.22,spin:.85,speed:1.05,color:"dual",c1:"#ff1428",c2:"#ff3ca6",laser:1,laserCol:"#e8f2ff",blind:.56,flash:1,strobe:"bar",phaser:.88,prism:.72,bar:3},{t0:64.8,cue:"gap",lv:[.68,.82,.64,.96,.58,.26,.64],preset:"xcross",spread:.56,gobo:.24,spin:.6,speed:.82,color:"dual",c1:"#ff2414",c2:"#ffbe6b",laser:.62,laserCol:"#ff3b2e",blind:.52,phaser:.65,prism:.55,bar:2},{t0:74.6,cue:"lyric",lv:[.46,.58,.38,.78,.28,.24,.48],preset:"razor",spread:.42,gobo:.14,spin:.28,speed:.62,color:"splitLR",c1:"#ff1428",c2:"#7ec8ff",laser:.18,laserCol:"#b8e2ff",blind:0,sparse:.62,phaser:.64,prism:0,bar:1},{t0:89.5,cue:"build",lv:[.62,.72,.58,.92,.42,.2,.6],preset:"apex",spread:.44,gobo:.15,spin:.5,speed:.78,color:"whiteAccent",c1:"#ff1630",c2:"#ffffff",laser:.35,laserCol:"#ffffff",blind:.32,phaser:.86,prism:.25,bar:2},{t0:94.1,cue:"climax",lv:[.88,.94,.78,.98,.8,.32,.68],preset:"lattice",spread:.44,gobo:.2,spin:.72,speed:.95,color:"whiteAccent",c1:"#1ee848",c2:"#ecfff2",laser:1,laserCol:"#2eff5c",blind:.24,flash:1,strobe:"bar",phaser:.84,prism:.62,bar:2},{t0:113.5,cue:"sing",lv:[.76,.8,.58,.92,.54,.3,.62],preset:"fanout",spread:.62,gobo:.25,spin:.42,speed:.68,color:"whiteAccent",c1:"#f59d2a",c2:"#fff0c8",laser:.58,laserCol:"#ffcf66",blind:.48,phaser:.45,prism:.35,bar:2},{t0:118.5,cue:"gap",lv:[.64,.72,.52,.86,.46,.28,.58],preset:"xcross",spread:.52,gobo:.22,spin:.48,speed:.62,color:"whiteAccent",c1:"#18d4e8",c2:"#cff8ff",laser:.52,laserCol:"#48f0ff",blind:.14,phaser:.52,prism:.4,bar:1},{t0:124.2,cue:"gap",lv:[.26,.64,.42,.7,.32,.72,.45],preset:"razor",spread:.38,gobo:.12,spin:.55,speed:.66,color:"dual",c1:"#d81228",c2:"#ff48a0",laser:.28,laserCol:"#ff5cb0",blind:0,sparse:.55,phaser:.68,prism:.92,bar:1,solo:-1},{t0:130.5,cue:"chart",lv:[.72,.86,.66,.94,.64,.66,.62],preset:"fanout",spread:.5,gobo:.2,spin:.82,speed:.88,color:"whiteAccent",c1:"#ff2e84",c2:"#fff2f8",laser:.68,laserCol:"#ff74b8",blind:.34,flash:1,phaser:.76,prism:.88,bar:2,solo:-1},{t0:136.5,cue:"calm",lv:[.46,.34,.22,.96,.16,.2,.66],preset:"curtain",spread:.66,gobo:.18,spin:.12,speed:.3,color:"whiteAccent",c1:"#7d9fe0",c2:"#eef4ff",laser:0,blind:0,flash:1,phaser:0,prism:0,bar:0},{t0:150.5,cue:"build",lv:[.14,.2,.16,.82,.06,.12,.52],preset:"apex",spread:.42,gobo:.08,spin:.1,speed:.22,color:"whiteAccent",c1:"#a8c0f0",c2:"#ffffff",laser:0,blind:0,phaser:.25,prism:0,bar:4},{t0:154.8,cue:"chart",lv:[.48,.68,.52,.94,.38,.22,.58],preset:"razor",spread:.4,gobo:.1,spin:.45,speed:.72,color:"whiteAccent",c1:"#c8dcff",c2:"#ffffff",laser:.32,laserCol:"#e6f2ff",blind:.2,flash:1,strobe:"beat",sparse:.45,phaser:.8,prism:.25,bar:3},{t0:160.2,cue:"build",lv:[.76,.84,.74,.96,.62,.28,.66],preset:"apex",spread:.46,gobo:.18,spin:.65,speed:.9,color:"whiteAccent",c1:"#ff1424",c2:"#ffffff",laser:.58,laserCol:"#ffd8e0",blind:.48,flash:1,phaser:.9,prism:.5,bar:2},{t0:164.7,cue:"climax",lv:[.96,1,.88,1,.94,.44,.76],preset:"lattice",spread:.44,gobo:.22,spin:.95,speed:1.15,color:"dual",c1:"#ff1224",c2:"#ff3098",laser:1,laserCol:"#dceeff",blind:.68,flash:1,strobe:"bar",phaser:.92,prism:.85,bar:2},{t0:178,cue:"climax",lv:[1,1,.96,1,1,.55,.84],preset:"ballyhoo",spread:.54,gobo:.28,spin:1.25,speed:1.32,color:"whiteAccent",c1:"#ff1c68",c2:"#ffffff",laser:1,laserCol:"#f2f8ff",blind:.92,flash:1,strobe:"half",phaser:1,prism:.95,bar:3},{t0:185.5,cue:"blackout",lv:[.1,.14,.12,.22,.08,0,.2],preset:"standby",spread:.4,gobo:0,spin:.1,speed:.2,color:"primary",c1:"#d0101c",c2:"#ff7040",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:4},{t0:187.2,cue:"outro",lv:[.84,.9,.82,.98,.74,.34,.68],preset:"xcross",spread:.48,gobo:.2,spin:.75,speed:.96,color:"dual",c1:"#ff1418",c2:"#ff8c38",laser:.72,laserCol:"#ff3828",blind:.62,flash:1,strobe:"bar",phaser:.78,prism:.45,bar:2},{t0:206.2,cue:"blackout",lv:[0,0,0,0,0,0,0],preset:"standby",spread:.4,gobo:0,spin:0,speed:0,color:"primary",c1:"#ff1418",c2:"#ffffff",laser:0,blind:0,blackout:1,phaser:0,prism:0,bar:0}]};function s(d,m){for(var y=d[0],v=1;v<d.length&&m>=d[v].t0;v++)y=d[v];return y}var r=[{preset:"curtain",spread:.88,phaser:.26,sparse:0},{preset:"razor",spread:.52,phaser:.56,sparse:.5},{preset:"wave",spread:1.02,phaser:.32,sparse:0},{preset:"apex",spread:.68,phaser:.44,sparse:0}],a=.06,o=.55,l=.34,c=function(d,m,y){return d<m?m:d>y?y:d},u=function(d,m){return d<=0?1:1-Math.exp(-m/d)};function p(d,m){var y=m&&m.type||"idle";if(y==="standby")return"standby";if(d&&d.ballad)return y==="sing"||y==="climax"||d.climax?"balladLift":"calm";if(d&&d.climax)return"climax";if(y==="lyric"||y==="calm"||y==="gap"||y==="intro"){var v=m.next&&d?m.next.t0-d.t:1/0,g=d&&d.beatP?8*d.beatP:3;if(y!=="calm"&&v>0&&v<=g&&(m.next.type==="sing"||m.next.type==="climax"))return"build";if(y==="lyric"&&d&&d.cue==="listen")return"calm"}return t[y]?y:"idle"}function h(d){var m=!!(d&&d.reduce),y={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,sparse:0,phaser:0,prism:0,barMode:0,solo:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0,c1:null,c2:null,laserCol:null},v=i.map(function(){return 0}),g=0,w=0,S=null,M=-99,T=null,f=null,x=0,_=0,N=null,C=null;function L(){for(var H=0;H<v.length;H++)v[H]=0,y[i[H]]=0;y.cue="standby",y.preset="standby",y.colorMode="primary",y.pod=y.blinderThermal=y.strobe=y.laserGain=y.blackout=y.energy=y.chase=y.sparse=0,y.phaser=y.prism=y.barMode=y.solo=0,y.c1=y.c2=y.laserCol=null,S=null,M=-99,T=null,f=null,x=0,_=0,N=null,C=null}function k(H,R,B,z,Z){H=H||{},R=R||{type:"idle"},B=B||0,z=c(z||0,0,.1);var gt=H.t||0,rt=H.playing===!1,O=R.type!=="standby"&&H.songId&&n[H.songId]?n[H.songId]:null,I=O?s(O,gt):null,_t=I?I.cue:p(H,R),xt=!I&&_t==="idle"&&typeof R.key=="number"?(R.key%e.length+e.length)%e.length:-1,j=I||(xt>=0?e[xt]:t[_t]);T!=null&&(gt<T-.05||gt>T+1.5)&&(gt<T-.05&&(M=-99,N=null),S=null,C=null),T=gt;var st=I?H.songId+"@"+I.t0:R.key!=null?R.key:R.type+"@"+(R.t0||0);st!==f&&(f!=null&&!H.ballad&&(I&&I.flash?_=.42:!I&&R.tr==="flash"&&(_=.9)),f=st,x=0),x+=z,_=Math.max(0,_-z);var ft=!I&&!H.ballad&&_t!=="standby"&&!!(Z&&Z.active),Lt=ft&&!rt,q=0,Ht=0;if(Lt&&Z.luma!=null&&Number.isFinite(+Z.luma)){var re=c(+Z.luma,0,1);re<.024&&!H.climax&&_t!=="climax"&&(q=1),C!=null&&re-C>.24&&!m&&gt-M>=l&&(Ht=1,_=Math.max(_,.36)),C=re}else C=null;if(I)y.blackout=!rt&&I.blackout?1:0;else{var zt=R.next&&R.next.tr==="flash"?R.next.t0-gt:-1;zt>0&&H.toClimax>0&&(zt=Math.min(zt,H.toClimax));var Jt=!rt&&!H.ballad&&!H.climax&&zt>0&&zt<=c(H.beatP||.35,.25,.6);y.blackout=Jt||q?1:0}for(var Wt=0,Ut=_t==="climax"||_>0||I&&I.flash||Ht>0,Gt=0;Gt<i.length;Gt++){var oe=j.lv[Gt];v[Gt]+=(oe-v[Gt])*u(oe>v[Gt]?Ut?.05:.22:I?.26:.45,z),Math.abs(v[Gt]-oe)<.002&&(v[Gt]=oe),y[i[Gt]]=y.blackout?0:v[Gt],Wt+=y[i[Gt]]}y.energy=Wt/i.length,y.pod=y.blackout?0:c(y.truss*.55+y.mh*.6,0,1);var ce=!I&&_t==="lyric"&&typeof R.key=="number"?r[(R.key%r.length+r.length)%r.length]:null;y.cue=_t,y.colorMode=j.color,y.preset=ce?ce.preset:j.preset,I&&I.c1?(y.c1=I.c1,y.c2=I.c2||null,y.laserCol=I.laserCol||null):ft&&Z.vivid&&Z.luma!=null&&Number.isFinite(+Z.luma)&&+Z.luma>.24&&Z.c1?(y.c1=Z.c1,y.c2=Z.c2||null,y.laserCol=j.laser>.2?Z.c2||Z.c1:null):y.c1=y.c2=y.laserCol=null,y.sparse=ce?ce.sparse:j.sparse?j.sparse:0,y.phaser=m||rt||y.blackout?0:ce?ce.phaser:j.phaser||0;var jt=m||y.blackout?0:j.prism||0;y.prism+=(jt-y.prism)*u(.28,z),jt===0&&y.prism<.01&&(y.prism=0),y.solo=I&&I.solo?I.solo:_t==="gap"&&!H.ballad?-1:0,y.barMode=y.blackout?I&&I.bar===0?0:4:j.bar!=null?j.bar:0,y.beamSpread+=((ce?ce.spread:j.spread)-y.beamSpread)*u(I?.18:.35,z),y.goboDepth+=(j.gobo-y.goboDepth)*u(.4,z),y.goboSpin=m?0:j.spin,m||(w+=z*j.speed*(rt?.4:1),g+=z*j.spin),y.sweep=w,y.spinPhase=g,y.chase=!m&&!rt&&(y.preset==="chase"||y.preset==="ballyhoo"||y.preset==="razor")?1:0;var ee=!H.ballad&&_t!=="calm"&&_t!=="standby"&&_t!=="blackout",$t=0;ee&&($t=j.blind,!I&&_t==="sing"?$t=c(.5+(H.hit||0)*.13,.45,.65):!I&&_t==="climax"?$t=x<1.2||H.down&&!m?1:j.blind:!I&&_t==="outro"&&($t=j.blind*Math.exp(-x/5)),rt&&($t*=.4),$t=Math.max($t,_>0?I||Ht?.72:1:0,c(B*1.2,0,1)),y.blackout&&($t=0)),y.blinderThermal+=($t-y.blinderThermal)*u($t>y.blinderThermal?a:o,z),$t===0&&y.blinderThermal<.004&&(y.blinderThermal=0),y.strobe*=Math.exp(-z/.055),y.strobe<.02&&(y.strobe=0);var me=H.beatP>0,ie=null;!m&&!rt&&!y.blackout&&ee&&((Ht||I&&I.flash&&st!==N)&&gt-M>=l&&(y.strobe=1,M=gt),me&&(I&&I.strobe?I.strobe==="half"?ie=Math.floor(H.swing*2):I.strobe==="beat"?ie=Math.floor(H.swing):I.strobe==="bar"&&(ie=Math.floor(H.swing/4)):I||(_t==="climax"?ie=Math.floor(H.swing*2):_t==="chart"&&(ie=H.cue==="jump"?Math.floor(H.swing):Math.floor(H.swing/4))))),N=st,ie!==null&&S!==null&&ie!==S&&gt-M>=l&&(y.strobe=1,M=gt),S=ie,(m||!ee||y.blackout)&&(y.strobe=0);var _e=!ee||y.blackout?0:j.laser;return y.laserGain+=(_e-y.laserGain)*u(_e>y.laserGain?.12:.25,z),_e===0&&(y.laserGain<.01||y.blackout)&&(y.laserGain=0),y}return{step:k,reset:L,state:y}}return{GROUPS:i,CUES:t,SONG_SCRIPTS:n,FLASH_GAP:l,cueName:p,createLighting:h}})});var j0=Dd((J0,Au)=>{(function(i,t){typeof Au=="object"&&Au.exports?Au.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:J0,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},a=function(T){return{m:"vj",vj:T}},o={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:a(4),box:e},intro:{wall:a(1),strip:e,panel:a(4),riser:a(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:a(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:a(4),panel:a(1),riser:r,box:e},chart:{wall:s,strip:a(4),panel:a(2),riser:s,box:a(3)},climax:{wall:n,strip:a(3),panel:a(3),riser:a(3),box:a(3)},gap:{wall:a(0),strip:a(4),panel:a(2),riser:a(4),box:e},outro:{wall:n,strip:e,panel:a(1),riser:a(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(T,f){return(T%f+f)%f},u=function(T){var f=Math.imul((T|0)^2654435769,2246822507);return f^=f>>>13,f=Math.imul(f,3266489909),(f^f>>>16)>>>0};function p(T){if(!T)return"";if(T.listen)return"listen";var f=T.acts&&T.acts.length?T.acts[0]:"";return f==="clap"&&T.call&&String(T.call).indexOf("\u53CD\u62CD")>=0?"offbeat":f}function h(T,f,x){var _=T.lines[f],N=T.lines[f+1];return _.dur!=null?_.t+_.dur:N?Math.min(N.t,_.t+10):Math.min(x,_.t+6)}function d(T){return T.beat?{P:60/T.beat[0],b0:+T.beat[1]||0,bars:!!T.beat[2]}:null}function m(T){return function(f){if(!T)return f;var x=Math.round((f-T.b0)/T.P),_=T.b0+x*T.P;if(T.bars){var N=Math.round((f-T.b0)/(4*T.P))*4,C=T.b0+N*T.P;Math.abs(C-f)<=.75*T.P&&(_=C)}return Math.max(0,_)}}function y(T,f){var x=d(T),_=[];return f=f||1e9,T.lines.forEach(function(N,C){var L=p(N);if(i[L]){var k=h(T,C,f),H=_.length;if(x&&(L==="clap"||L==="offbeat"||L==="jump"||L==="wave"))for(var R=Math.ceil((N.t-x.b0)/x.P-.3),B=Math.floor((k-.05-x.b0)/x.P),z=R;z<=B&&_.length-H<64;z++)L==="offbeat"&&c(z,2)!==1||L==="wave"&&c(z,2)!==0||_.push({t:x.b0+z*x.P,kind:L,len:0,label:"",line:C,first:_.length===H});_.length===H&&_.push({t:N.t,kind:L,len:Math.max(0,Math.min(k-N.t,6)),label:L==="call"?String(N.call||""):"",line:C,first:!0})}}),_.sort(function(N,C){return N.t-C.t})}function v(T,f){f=f||{};var x=T.lines||[],_=x.length,N=d(T),C=m(N),L=_?h(T,_-1,1/0):0,k=f.dur>0?f.dur:_?L+6:60,H=function(St){return N?St*N.P:St*.5},R=N?Math.min(3,Math.max(1.5,H(4))):2,B=N?Math.max(3,H(8)):3.5,z=N?Math.max(6,H(16)):8,Z=[];x.forEach(function(St,Xt){var Qt=p(St),D=h(T,Xt,k);i[Qt]?Z.push({t0:Math.max(0,St.t-R),t1:D+.3,type:"chart",pri:3,line:Xt}):Z.push({t0:St.t,t1:D,type:Qt==="sing"?"sing":Qt==="listen"||T.ballad?"calm":"lyric",pri:Qt==="sing"?2:1,line:Xt})}),T.climax!=null&&T.climax<k&&Z.push({t0:T.climax,t1:Math.min(k,T.climax+Math.max(4,H(8))),type:"climax",pri:4,line:-1});var gt=[0,k];Z.forEach(function(St){gt.push(Math.min(k,Math.max(0,St.t0)),Math.min(k,Math.max(0,St.t1)))}),gt.sort(function(St,Xt){return St-Xt});for(var rt=_?x[0].t:k,O=[],I=0;I<gt.length-1;I++){var _t=gt[I],xt=gt[I+1];if(!(xt-_t<.001)){var j=(_t+xt)/2,st=null;Z.forEach(function(St){j>=St.t0&&j<St.t1&&(!st||St.pri>st.pri||St.pri===st.pri&&St.t0>st.t0)&&(st=St)});var ft=st?st.type:j<rt?"intro":j>=L?"outro":"gap";O.push({t0:_t,t1:xt,type:ft,line:st?st.line:-1,starts:st&&st.type!=="chart"&&st.type!=="climax"&&Math.abs(_t-x[st.line].t)<.001?[_t]:[]})}}var Lt=Math.max(2.5,H(4)),q=[];O.forEach(function(St){var Xt=q[q.length-1];if(Xt&&Xt.type===St.type){Xt.t1=St.t1,Xt.starts=Xt.starts.concat(St.starts);return}q.push({t0:St.t0,t1:St.t1,type:St.type,line:St.line,starts:St.starts.slice()})});var Ht=function(St){return St.type==="chart"||St.type==="climax"};for(I=1;I<q.length-1;I++)!Ht(q[I])&&q[I-1].type==="chart"&&q[I+1].type==="chart"&&q[I].t1-q[I].t0<Lt&&(q[I-1].t1=q[I+1].t1,q.splice(I,2),I--);var re=function(St){return St&&(St.type==="lyric"||St.type==="calm"||St.type==="sing")};for(I=0;I<q.length;I++){var zt=q[I];zt.type!=="gap"||zt.t1-zt.t0>=B||(re(q[I-1])?(q[I-1].t1=zt.t1,q.splice(I,1),I--):re(q[I+1])&&(q[I+1].t0=zt.t0,q.splice(I,1),I--))}for(I=1;I<q.length;I++)q[I].type===q[I-1].type&&q[I].type!=="climax"&&(q[I-1].t1=q[I].t1,q[I-1].starts=q[I-1].starts.concat(q[I].starts),q.splice(I,1),I--);for(var Jt=0,Wt=!0;Wt&&Jt<200;Jt++){for(Wt=!1,I=0;I<q.length;I++){var Ut=q[I];if(!(Ht(Ut)||Ut.t1-Ut.t0>=B||q.length===1)){var Gt=q[I-1],oe=q[I+1];Gt&&!Ht(Gt)?(Gt.t1=Ut.t1,Gt.starts=Gt.starts.concat(Ut.starts)):oe&&!Ht(oe)?(oe.t0=Ut.t0,oe.starts=Ut.starts.concat(oe.starts)):Gt?Gt.t1=Ut.t1:oe.t0=Ut.t0,q.splice(I,1),Wt=!0;break}}for(I=1;I<q.length;I++)q[I].type===q[I-1].type&&q[I].type!=="climax"&&(q[I-1].t1=q[I].t1,q[I-1].starts=q[I-1].starts.concat(q[I].starts),q.splice(I,1),I--,Wt=!0)}for(I=1;I<q.length;I++){var ce=C(q[I].t0);ce>q[I-1].t0+.2&&ce<q[I].t1-.2?(q[I-1].t1=ce,q[I].t0=ce):q[I].t0=q[I-1].t1}var jt=[];q.forEach(function(St){if(Ht(St)||St.t1-St.t0<=z){jt.push(ee(St,St.t0,St.t1,0));return}for(var Xt=St.starts.map(C).filter(function(ct){return ct>St.t0+B-.001&&ct<St.t1-B+.001}),Qt=St.t0,D=0;St.t1-Qt>z;){var b=Xt.filter(function(ct){return ct>=Qt+B-.001&&ct<=Qt+z+.001}),G=b.length?b[b.length-1]:C(Qt+z);if(G<=Qt+.5||St.t1-G<B*.75)break;jt.push(ee(St,Qt,G,D++)),Qt=G}jt.push(ee(St,Qt,St.t1,D))});function ee(St,Xt,Qt,D){return{t0:Xt,t1:Qt,type:St.type,line:St.line,part:D}}var $t=0,me="",ie=["pan","push","low"],_e=[t.tunnel,t.lasers,t.eq,t.kaleido];jt.forEach(function(St,Xt){var Qt,D,b="",G=($t>>1)%2,ct;if(St.type==="chart")Qt=D={m:"chart"};else if(St.type==="climax"){var Q=Z.some(function(Mt){return Mt.type==="chart"&&Mt.t0<St.t1&&Mt.t1>St.t0});Qt={m:"crowd"},D=Q?{m:"chart"}:{m:"vj",vj:t.burst},b="crane"}else if(St.type==="sing")ct={m:"crowd"},b=St.part%2?"pan":"crane",Qt=G?ct:{m:"lyric"},D=G?{m:"lyric"}:ct,$t++;else if(St.type==="lyric"||St.type==="calm")ct=$t%2?{m:"vj",vj:St.type==="calm"?t.kaleido:_e[($t>>1)%4]}:{m:"crowd"},Qt=G?ct:{m:"lyric"},D=G?{m:"lyric"}:ct,$t++;else if(St.type==="outro")Qt={m:"crowd"},D={m:"vj",vj:t.eq},b="crane",St.part%2&&(Qt={m:"vj",vj:t.kaleido},D={m:"crowd"},b="pan");else{var Pt=St.type==="intro"?St.part%2?t.tunnel:t.kaleido:St.part%2?t.lasers:t.eq;Qt=St.part%2?{m:"crowd"}:{m:"vj",vj:Pt},D=St.part%2?{m:"vj",vj:Pt}:{m:"crowd"}}(Qt.m==="crowd"||D.m==="crowd")&&!b&&(b=ie[u(Xt*31+$t)%3],b===me&&(b=ie[(ie.indexOf(b)+1)%3])),b&&(me=b);var Ot=jt[Xt-1];St.tr=Ot?St.type==="climax"?"flash":St.type==="chart"?"glitch":Ot.type==="chart"||Ot.type==="climax"?"wipe":St.type==="calm"||T.ballad?"fade":$t%4===3?"wipe":"cut":"cut",St.L=Qt,St.R=D,St.cam=b,St.looks=o[St.type==="lyric"&&($t>>1)%2?"lyric2":St.type]||o.idle});var J=[],Me=Math.min(20,k*.15),ge=function(St){var Xt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[St.type]||0,Qt=(St.t0+St.t1)/2/k;return Xt+(Qt>.3&&Qt<.75?1:0)+Math.min(1,(St.t1-St.t0)/z)*.5},fe=jt.map(function(St,Xt){return{s:St,idx:Xt}}).filter(function(St){var Xt=St.s;return Xt.type!=="climax"&&(Xt.L.m==="crowd"||Xt.R.m==="crowd")&&Xt.t1-Xt.t0>=Math.min(B,4)&&Xt.t0>=Me}).sort(function(St,Xt){return ge(Xt.s)-ge(St.s)||St.s.t0-Xt.s.t0});if(fe[0]&&J.push(fe[0].idx),k>150){var Vt=fe.filter(function(St){return Math.abs(St.s.t0-fe[0].s.t0)>=60})[0];Vt&&J.push(Vt.idx)}return J.forEach(function(St){jt[St].cam="you"}),{dur:k,segs:jt,you:J.sort(function(St,Xt){return St-Xt})}}function g(T,f){var x=T.segs,_=0,N=x.length-1;if(!x.length)return-1;if(f<x[0].t0)return 0;for(;_<N;){var C=_+N+1>>1;x[C].t0<=f?_=C:N=C-1}return _}var w=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function S(T){var f=Math.floor(T/8),x=w[c(f,w.length)];return{key:f,t0:f*8,t1:f*8+8,type:"idle",L:x.L,R:x.R,cam:x.cam,tr:x.tr,line:-1,looks:o.idle}}function M(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:a(1),R:a(1),cam:"",tr:"fade",line:-1,looks:o.standby}}return{POP:i,VJ:t,LOOK:o,ROLES:l,lineEnd:h,kindOf:p,notes:y,plan:v,at:g,idle:S,standby:M}})});var Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mp=0,Xh=1,bp=2;var bo=1,Sp=2,sa=3,Gn=0,Jn=1,qe=2,_s=0,ra=1,Mn=2,Yh=3,qh=4,Ec=5;var ns=100,wp=101,Tp=102,Ap=103,Ep=104,Cc=200,So=201,Cp=202,Rp=203,wo=204,Kh=205,Pp=206,Ip=207,Lp=208,Zh=209,Dp=210,Np=211,Up=212,Fp=213,Op=214,Yl=0,ql=1,Kl=2,Gr=3,Zl=4,$l=5,Jl=6,jl=7,Rc=0,Bp=1,zp=2,Ui=0,$h=1,Jh=2,jh=3,To=4,Qh=5,tf=6,ef=7;var nf=300,dr=301,aa=302,Pc=303,Ic=304,Pi=1e3,bi=1001,Ql=1002,Kn=1003,kp=1004;var Ao=1005;var Ln=1006,Lc=1007;var Ms=1008;var ri=1009,sf=1010,rf=1011,oa=1012,Dc=1013,Ki=1014,Fi=1015,Ai=1016,Nc=1017,Uc=1018,pr=1020,af=35902,of=35899,lf=1021,cf=1022,Zi=1023,vs=1026,bs=1027,Fc=1028,Oc=1029,Xs=1030,Bc=1031;var zc=1033,Eo=33776,Co=33777,Ro=33778,Po=33779,kc=35840,Hc=35841,Gc=35842,Vc=35843,Wc=36196,Xc=37492,Yc=37496,qc=37488,Kc=37489,Io=37490,Zc=37491,$c=37808,Jc=37809,jc=37810,Qc=37811,tu=37812,eu=37813,nu=37814,iu=37815,su=37816,ru=37817,au=37818,ou=37819,lu=37820,cu=37821,uu=36492,hu=36494,fu=36495,du=36283,pu=36284,Lo=36285,mu=36286;var Xa=2300,tc=2301,Wl=2302,Lh=2303,Dh=2400,Nh=2401,Uh=2402;var Hp=3200;var la=0,Gp=1,Ss="",Qe="srgb",Ya="srgb-linear",qa="linear",ln="srgb";var Xl=7680;var Vp=519,Wp=512,Xp=513,Yp=514,uf=515,qp=516,Kp=517,hf=518,ff=519,df=35044;var pf="300 es",Ri=2e3,Vr=2001;function Bg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=Ka("canvas");return i.style.display="block",i}var Ud={},Wr=null;function Za(...i){let t="THREE."+i.shift();Wr?Wr("log",t,...i):console.log(t,...i)}function $p(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=$p(i);let t="THREE."+i.shift();if(Wr)Wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=$p(i);let t="THREE."+i.shift();if(Wr)Wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ka(...i){let t=i.join(" ");t in Ud||(Ud[t]=!0,Ce(...i))}function Jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jp={[Yl]:Yl,[Kl]:Jl,[Zl]:Zl,[Gr]:$l,[ql]:ql,[Jl]:Kl,[jl]:jl,[$l]:Gr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=1234567,Ha=Math.PI/180,Xr=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function mf(i,t){return(i%t+t)%t}function kg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ga(i,t,e){return(1-e)*i+e*t}function Gg(i,t,e,n){return Ga(i,t,1-Math.exp(-e*n))}function Vg(i,t=1){return t-Math.abs(mf(i,t*2)-t)}function Wg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qg(i,t){return i+Math.random()*(t-i)}function Kg(i){return i*(.5-Math.random())}function Zg(i){i!==void 0&&(Fd=i);let t=Fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $g(i){return i*Ha}function Jg(i){return i*Xr}function jg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tv(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),p=r((t-n)/2),h=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*p,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*p,o*c);break;case"ZXZ":i.set(l*p,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vf(i,t){if(t.constructor===Float32Array)return i;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xf(i,t){if(t.constructor===Float32Array)return i;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wn={DEG2RAD:Ha,RAD2DEG:Xr,generateUUID:ws,clamp:ke,euclideanModulo:mf,mapLinear:kg,inverseLerp:Hg,lerp:Ga,damp:Gg,pingpong:Vg,smoothstep:Wg,smootherstep:Xg,randInt:Yg,randFloat:qg,randFloatSpread:Kg,seededRandom:Zg,degToRad:$g,radToDeg:Jg,isPowerOfTwo:jg,ceilPowerOfTwo:Qg,floorPowerOfTwo:gf,setQuaternionFromProperEuler:tv,normalize:xf,denormalize:vf},wf=class wf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;var ne=wf,Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(p!==y||l!==h||c!==d||u!==m){let v=l*h+c*d+u*m+p*y;v<0&&(h=-h,d=-d,m=-m,y=-y,v=-v);let g=1-o;if(v<.9995){let w=Math.acos(v),S=Math.sin(w);g=Math.sin(g*w)/S,o=Math.sin(o*w)/S,l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,p=p*g+y*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,p=p*g+y*o;let w=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=w,c*=w,u*=w,p*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*p+l*d-c*h,t[e+1]=l*m+u*h+c*p-o*d,t[e+2]=c*m+u*d+o*h-l*p,t[e+3]=u*m-o*p-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p-h*d*m;break;case"YXZ":this._x=h*u*p+c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p+h*d*m;break;case"ZXY":this._x=h*u*p-c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p-h*d*m;break;case"ZYX":this._x=h*u*p-c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p+h*d*m;break;case"YZX":this._x=h*u*p+c*d*m,this._y=c*d*p+h*u*m,this._z=c*u*m-h*d*p,this._w=c*u*p-h*d*m;break;case"XZY":this._x=h*u*p-c*d*m,this._y=c*d*p-h*u*m,this._z=c*u*m+h*d*p,this._w=c*u*p+h*d*m;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],h=n+o+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tf=class Tf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this.z=ke(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this.z=ke(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lh.copy(this).projectOnVector(t),this.sub(lh)}reflect(t){return this.sub(lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tf.prototype.isVector3=!0;var K=Tf,lh=new K,Od=new Rn,Af=class Af{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],h=n[2],d=n[5],m=n[8],y=s[0],v=s[3],g=s[6],w=s[1],S=s[4],M=s[7],T=s[2],f=s[5],x=s[8];return r[0]=a*y+o*w+l*T,r[3]=a*v+o*S+l*f,r[6]=a*g+o*M+l*x,r[1]=c*y+u*w+p*T,r[4]=c*v+u*S+p*f,r[7]=c*g+u*M+p*x,r[2]=h*y+d*w+m*T,r[5]=h*v+d*S+m*f,r[8]=h*g+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*p+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=p*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ka("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(t,e)),this}rotate(t){return ka("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-t)),this}translate(t,e){return ka("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Af.prototype.isMatrix3=!0;var Le=Af,ch=new Le,Bd=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ev(){let i={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ln&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ln&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ya]:{primaries:t,whitePoint:n,transfer:qa,toXYZ:Bd,fromXYZ:zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ln,toXYZ:Bd,fromXYZ:zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var Ze=ev();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Ka("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nv=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var iv=0,hh=new K,Zn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Ln,a=Ms,o=Zi,l=ri,c=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=ws(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=nf;Zn.DEFAULT_ANISOTROPY=1;var Ef=class Ef{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],h=l[1],d=l[5],m=l[9],y=l[2],v=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+y)<.1&&Math.abs(m+v)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,T=(g+1)/2,f=(u+h)/4,x=(p+y)/4,_=(m+v)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=f/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=f/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=_/r),this.set(n,s,r,e),this}let w=Math.sqrt((v-m)*(v-m)+(p-y)*(p-y)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(v-m)/w,this.y=(p-y)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this.z=ke(this.z,t.z,e.z),this.w=ke(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this.z=ke(this.z,t,e),this.w=ke(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ef.prototype.isVector4=!0;var sn=Ef,nc=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ac=class Ac{constructor(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,v)}set(t,e,n,s,r,a,o,l,c,u,p,h,d,m,y,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=h,g[3]=d,g[7]=m,g[11]=y,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ac().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*p,m=o*u,y=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=d+m*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*p,m=c*u,y=c*p;e[0]=h+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*p,m=c*u,y=c*p;e[0]=h-y*o,e[4]=-a*p,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*p,m=o*u,y=o*p;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+y,e[1]=l*p,e[5]=y*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-h*p,e[8]=m*p+d,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*p+m,e[10]=h-y*p}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=h*p+y,e[5]=a*u,e[9]=d*p-m,e[2]=m*p-d,e[6]=o*u,e[10]=y*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sv,t,rv)}lookAt(t,e,n){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Ns.crossVectors(n,yi),Ns.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Ns.crossVectors(n,yi)),Ns.normalize(),gl.crossVectors(yi,Ns),s[0]=Ns.x,s[4]=gl.x,s[8]=yi.x,s[1]=Ns.y,s[5]=gl.y,s[9]=yi.y,s[2]=Ns.z,s[6]=gl.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],h=n[9],d=n[13],m=n[2],y=n[6],v=n[10],g=n[14],w=n[3],S=n[7],M=n[11],T=n[15],f=s[0],x=s[4],_=s[8],N=s[12],C=s[1],L=s[5],k=s[9],H=s[13],R=s[2],B=s[6],z=s[10],Z=s[14],gt=s[3],rt=s[7],O=s[11],I=s[15];return r[0]=a*f+o*C+l*R+c*gt,r[4]=a*x+o*L+l*B+c*rt,r[8]=a*_+o*k+l*z+c*O,r[12]=a*N+o*H+l*Z+c*I,r[1]=u*f+p*C+h*R+d*gt,r[5]=u*x+p*L+h*B+d*rt,r[9]=u*_+p*k+h*z+d*O,r[13]=u*N+p*H+h*Z+d*I,r[2]=m*f+y*C+v*R+g*gt,r[6]=m*x+y*L+v*B+g*rt,r[10]=m*_+y*k+v*z+g*O,r[14]=m*N+y*H+v*Z+g*I,r[3]=w*f+S*C+M*R+T*gt,r[7]=w*x+S*L+M*B+T*rt,r[11]=w*_+S*k+M*z+T*O,r[15]=w*N+S*H+M*Z+T*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],h=t[10],d=t[14],m=t[3],y=t[7],v=t[11],g=t[15],w=l*d-c*h,S=o*d-c*p,M=o*h-l*p,T=a*d-c*u,f=a*h-l*u,x=a*p-o*u;return e*(y*w-v*S+g*M)-n*(m*w-v*T+g*f)+s*(m*S-y*T+g*x)-r*(m*M-y*f+v*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],h=t[10],d=t[11],m=t[12],y=t[13],v=t[14],g=t[15],w=e*o-n*a,S=e*l-s*a,M=e*c-r*a,T=n*l-s*o,f=n*c-r*o,x=s*c-r*l,_=u*y-p*m,N=u*v-h*m,C=u*g-d*m,L=p*v-h*y,k=p*g-d*y,H=h*g-d*v,R=w*H-S*k+M*L+T*C-f*N+x*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return t[0]=(o*H-l*k+c*L)*B,t[1]=(s*k-n*H-r*L)*B,t[2]=(y*x-v*f+g*T)*B,t[3]=(h*f-p*x-d*T)*B,t[4]=(l*C-a*H-c*N)*B,t[5]=(e*H-s*C+r*N)*B,t[6]=(v*M-m*x-g*S)*B,t[7]=(u*x-h*M+d*S)*B,t[8]=(a*k-o*C+c*_)*B,t[9]=(n*C-e*k-r*_)*B,t[10]=(m*f-y*M+g*w)*B,t[11]=(p*M-u*f-d*w)*B,t[12]=(o*N-a*L-l*_)*B,t[13]=(e*L-n*N+s*_)*B,t[14]=(y*S-m*T-v*w)*B,t[15]=(u*T-p*S+h*w)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,h=r*c,d=r*u,m=r*p,y=a*u,v=a*p,g=o*p,w=l*c,S=l*u,M=l*p,T=n.x,f=n.y,x=n.z;return s[0]=(1-(y+g))*T,s[1]=(d+M)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-M)*f,s[5]=(1-(h+g))*f,s[6]=(v+w)*f,s[7]=0,s[8]=(m+S)*x,s[9]=(v-w)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let c=1/a,u=1/o,p=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=p,Wi.elements[9]*=p,Wi.elements[10]*=p,e.setFromRotationMatrix(Wi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ri,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Ri)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ri,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Ri)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ac.prototype.isMatrix4=!0;var Pe=Ac,Sr=new K,Wi=new Pe,sv=new K(0,0,0),rv=new K(1,1,1),Ns=new K,gl=new K,yi=new K,kd=new Pe,Hd=new Rn,Ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},av=0,Gd=new K,wr=new Rn,us=new Pe,vl=new K,Pa=new K,ov=new K,lv=new Rn,Vd=new K(1,0,0),Wd=new K(0,1,0),Xd=new K(0,0,1),Yd={type:"added"},cv={type:"removed"},Tr={type:"childadded",child:null},fh={type:"childremoved",child:null},dn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new Ii,n=new Rn,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Le}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(Wd,t)}rotateZ(t){return this.rotateOnAxis(Xd,t)}translateOnAxis(t,e){return Gd.copy(t).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(Wd,t)}translateZ(t){return this.translateOnAxis(Xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vl.copy(t):vl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Pa,vl,this.up):us.lookAt(vl,Pa,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(us),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cv),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,ov),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,lv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new K(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},uv={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let v=e.getJointPose(y,n),g=this._getHandJoint(c,y);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},xl={h:0,s:0,l:0};function dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ze.workingColorSpace){if(t=mf(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dh(a,r,t+1/3),this.g=dh(a,r,t),this.b=dh(a,r,t-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ze.workingToColorSpace(si.copy(this),t),Math.round(ke(si.r*255,0,255))*65536+Math.round(ke(si.g*255,0,255))*256+Math.round(ke(si.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.workingToColorSpace(si.copy(this),e);let n=si.r,s=si.g,r=si.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ze.workingColorSpace){return Ze.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=Qe){Ze.workingToColorSpace(si.copy(this),t);let e=si.r,n=si.g,s=si.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(xl);let n=Ga(Us.h,xl.h,e),s=Ga(Us.s,xl.s,e),r=Ga(Us.l,xl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Kt;Kt.NAMES=Qp;var Ja=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new K,hs=new K,ph=new K,fs=new K,Ar=new K,Er=new K,qd=new K,mh=new K,gh=new K,vh=new K,xh=new sn,yh=new sn,_h=new sn,ms=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xi.subVectors(s,e),hs.subVectors(n,e),ph.subVectors(t,e);let a=Xi.dot(Xi),o=Xi.dot(hs),l=Xi.dot(ph),c=hs.dot(hs),u=hs.dot(ph),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xh.setScalar(0),yh.setScalar(0),_h.setScalar(0),xh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,n),_h.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(yh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(t,e,n,s){return Xi.subVectors(n,e),hs.subVectors(t,e),Xi.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Xi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Er.subVectors(r,n),mh.subVectors(t,n);let l=Ar.dot(mh),c=Er.dot(mh);if(l<=0&&c<=0)return e.copy(n);gh.subVectors(t,s);let u=Ar.dot(gh),p=Er.dot(gh);if(u>=0&&p<=u)return e.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ar,a);vh.subVectors(t,r);let d=Ar.dot(vh),m=Er.dot(vh);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Er,o);let v=u*m-d*p;if(v<=0&&p-u>=0&&d-m>=0)return qd.subVectors(r,s),o=(p-u)/(p-u+(d-m)),e.copy(s).addScaledVector(qd,o);let g=1/(v+y+h);return a=y*g,o=h*g,e.copy(n).addScaledVector(Ar,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ts=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yl.copy(n.boundingBox)),yl.applyMatrix4(t.matrixWorld),this.union(yl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),_l.subVectors(this.max,Ia),Cr.subVectors(t.a,Ia),Rr.subVectors(t.b,Ia),Pr.subVectors(t.c,Ia),Fs.subVectors(Rr,Cr),Os.subVectors(Pr,Rr),ir.subVectors(Cr,Pr);let e=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-ir.z,ir.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,ir.z,0,-ir.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-ir.y,ir.x,0];return!Mh(e,Cr,Rr,Pr,_l)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,Cr,Rr,Pr,_l))?!1:(Ml.crossVectors(Fs,Os),e=[Ml.x,Ml.y,Ml.z],Mh(e,Cr,Rr,Pr,_l))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new K,new K,new K,new K,new K,new K,new K,new K],Yi=new K,yl=new ts,Cr=new K,Rr=new K,Pr=new K,Fs=new K,Os=new K,ir=new K,Ia=new K,_l=new K,Ml=new K,sr=new K;function Mh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),u=n.dot(sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Fn=new K,bl=new ne,hv=0,On=class extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=df,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=t!==void 0?gu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix3(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xf(t,this.array)}};var ja=class extends On{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends On{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xe=class extends On{constructor(t,e,n){super(new Float32Array(t),e,n)}},fv=new ts,La=new K,bh=new K,xs=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(bh)),this.expandByPoint(La.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dv=0,Ci=new Pe,Sh=new dn,Ir=new K,_i=new ts,Da=new ts,qn=new K,pn=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bg(t)?Qa:ja)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(qn.addVectors(_i.min,Da.min),_i.expandByPoint(qn),qn.addVectors(_i.max,Da.max),_i.expandByPoint(qn)):(_i.expandByPoint(Da.min),_i.expandByPoint(Da.max))}_i.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qn.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(t,c),qn.add(Ir)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new On(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new K,l[N]=new K;let u=new K,p=new K,h=new K,d=new ne,m=new ne,y=new ne,v=new K,g=new K;function w(N,C,L){c[N]=c[C]=c[L]=1,u.fromBufferAttribute(n,N),p.fromBufferAttribute(n,C),h.fromBufferAttribute(n,L),d.fromBufferAttribute(r,N),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),p.sub(u),h.sub(u),m.sub(d),y.sub(d);let k=1/(m.x*y.y-y.x*m.y);isFinite(k)&&(v.copy(p).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(k),g.copy(h).multiplyScalar(m.x).addScaledVector(p,-y.x).multiplyScalar(k),o[N].add(v),o[C].add(v),o[L].add(v),l[N].add(g),l[C].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,C=S.length;N<C;++N){let L=S[N],k=L.start,H=L.count;for(let R=k,B=k+H;R<B;R+=3)w(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new K,T=new K,f=new K,x=new K;function _(N){f.fromBufferAttribute(s,N),x.copy(f);let C=o[N];M.copy(C),M.sub(f.multiplyScalar(f.dot(C))).normalize(),T.crossVectors(x,C);let k=T.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,k)}for(let N=0,C=n.count;N<C;++N)c[N]&&_(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,u=new K,p=new K;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),y=t.getX(h+1),v=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,v),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,v),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let y=0,v=l.length;y<v;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new On(h,u,p)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,d=p.length;h<d;h++)u.push(p[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=df,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ci=new K,to=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?gu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xf(t,this.data.array)}},wh=new K,pv=new K,mv=new Le,Mi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(pv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mv.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gv=0,Li=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=ra,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=Kh,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=class extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr,Na=new K,Dr=new K,Nr=new K,Ur=new ne,Ua=new ne,t0=new Pe,Sl=new K,Fa=new K,wl=new K,Zd=new ne,Th=new ne,$d=new ne,Di=class extends dn{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new pn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sc(e,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new to(n,3,0,!1)),Lr.setAttribute("uv",new to(n,2,3,!1))}this.geometry=Lr,this.material=t,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),t0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Tl(Sl.set(-.5,-.5,0),Nr,a,Dr,s,r),Tl(Fa.set(.5,-.5,0),Nr,a,Dr,s,r),Tl(wl.set(.5,.5,0),Nr,a,Dr,s,r),Zd.set(0,0),Th.set(1,0),$d.set(1,1);let o=t.ray.intersectTriangle(Sl,Fa,wl,!1,Na);if(o===null&&(Tl(Fa.set(-.5,.5,0),Nr,a,Dr,s,r),Th.set(0,1),o=t.ray.intersectTriangle(Sl,wl,Fa,!1,Na),o===null))return;let l=t.ray.origin.distanceTo(Na);l<t.near||l>t.far||e.push({distance:l,point:Na.clone(),uv:ms.getInterpolation(Na,Sl,Fa,wl,Zd,Th,$d,new ne),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Tl(i,t,e,n,s,r){Ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*Ur.x-s*Ur.y,Ua.y=s*Ur.x+r*Ur.y):Ua.copy(Ur),i.copy(t),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(t0)}var ps=new K,Ah=new K,Al=new K,El=new K,zs=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ah.copy(t).add(e).multiplyScalar(.5),Al.copy(e).sub(t).normalize(),El.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Al),o=El.dot(this.direction),l=-El.dot(Al),c=El.lengthSq(),u=Math.abs(1-a*a),p,h,d,m;if(u>0)if(p=a*l-o,h=a*o-l,m=r*u,p>=0)if(h>=-m)if(h<=m){let y=1/u;p*=y,h*=y,d=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;else h<=-m?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+h*(h+2*l)+c):h<=m?(p=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),d=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ah).addScaledVector(Al,h),d}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,h=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,v=e.z-a.z,g=n.x-a.x,w=n.y-a.y,S=n.z-a.z,M=Math.abs(l),T=Math.abs(c),f=Math.abs(u),x,_,N,C,L,k,H,R,B,z,Z,gt;if(M>=T&&M>=f?(N=l,k=p,B=m,gt=g,l>=0?(x=c,_=u,C=h,L=d,H=y,R=v,z=w,Z=S):(x=u,_=c,C=d,L=h,H=v,R=y,z=S,Z=w)):T>=f?(N=c,k=h,B=y,gt=w,c>=0?(x=u,_=l,C=d,L=p,H=v,R=m,z=S,Z=g):(x=l,_=u,C=p,L=d,H=m,R=v,z=g,Z=S)):(N=u,k=d,B=v,gt=S,u>=0?(x=l,_=c,C=p,L=h,H=m,R=y,z=g,Z=w):(x=c,_=l,C=h,L=p,H=y,R=m,z=w,Z=g)),N===0)return null;let rt=x/N,O=_/N,I=1/N,_t=C-rt*k,xt=L-O*k,j=H-rt*B,st=R-O*B,ft=z-rt*gt,Lt=Z-O*gt,q=ft*st-Lt*j,Ht=_t*Lt-xt*ft,re=j*xt-st*_t;if(s){if(q<0||Ht<0||re<0)return null}else if((q<0||Ht<0||re<0)&&(q>0||Ht>0||re>0))return null;let zt=q+Ht+re;if(zt===0)return null;let Jt=I*(q*k+Ht*B+re*gt);return(zt>0?Jt<0:Jt>0)?null:this.at(Jt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jd=new Pe,rr=new zs,Cl=new xs,jd=new K,Rl=new K,Pl=new K,Il=new K,Eh=new K,Ll=new K,Qd=new K,Dl=new K,he=class extends dn{constructor(t=new pn,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ll.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(Eh.fromBufferAttribute(p,t),a?Ll.addScaledVector(Eh,u):Ll.addScaledVector(Eh.sub(e),u))}e.add(Ll)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Cl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Cl,jd)===null||rr.origin.distanceToSquared(jd)>(t.far-t.near)**2))&&(Jd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let v=h[m],g=a[v.materialIndex],w=Math.max(v.start,d.start),S=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let M=w,T=S;M<T;M+=3){let f=o.getX(M),x=o.getX(M+1),_=o.getX(M+2);s=Nl(this,g,t,n,c,u,p,f,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let v=m,g=y;v<g;v+=3){let w=o.getX(v),S=o.getX(v+1),M=o.getX(v+2);s=Nl(this,a,t,n,c,u,p,w,S,M),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let v=h[m],g=a[v.materialIndex],w=Math.max(v.start,d.start),S=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let M=w,T=S;M<T;M+=3){let f=M,x=M+1,_=M+2;s=Nl(this,g,t,n,c,u,p,f,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let v=m,g=y;v<g;v+=3){let w=v,S=v+1,M=v+2;s=Nl(this,a,t,n,c,u,p,w,S,M),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function vv(i,t,e,n,s,r,a,o){let l;if(t.side===Jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gn,o),l===null)return null;Dl.copy(o),Dl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dl);return c<e.near||c>e.far?null:{distance:c,point:Dl.clone(),object:i}}function Nl(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Rl),i.getVertexPosition(l,Pl),i.getVertexPosition(c,Il);let u=vv(i,t,e,n,Rl,Pl,Il,Qd);if(u){let p=new K;ms.getBarycoord(Qd,Rl,Pl,Il,p),s&&(u.uv=ms.getInterpolatedAttribute(s,o,l,c,p,new ne)),r&&(u.uv1=ms.getInterpolatedAttribute(r,o,l,c,p,new ne)),a&&(u.normal=ms.getInterpolatedAttribute(a,o,l,c,p,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new K,materialIndex:0};ms.getNormal(Rl,Pl,Il,h.normal),u.face=h,u.barycoord=p}return u}var lr=class extends Zn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Kn,u=Kn,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class extends On{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Pe,tp=new Pe,Ul=[],ep=new ts,xv=new Pe,Oa=new he,Ba=new xs,mn=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $e(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),ep.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(ep)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Ba.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),tp.multiplyMatrices(n,Fr),Oa.matrixWorld=tp,Oa.raycast(t,Ul);for(let a=0,o=Ul.length;a<o;a++){let l=Ul[a];l.instanceId=r,l.object=this,e.push(l)}Ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $e(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Fc,Fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new xs,yv=new ne(.5,.5),Fl=new K,es=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],d=r[7],m=r[8],y=r[9],v=r[10],g=r[11],w=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,g-m,T-w).normalize(),s[1].setComponents(c+a,d+u,g+m,T+w).normalize(),s[2].setComponents(c+o,d+p,g+y,T+S).normalize(),s[3].setComponents(c-o,d-p,g-y,T-S).normalize(),n)s[4].setComponents(l,h,v,M).normalize(),s[5].setComponents(c-l,d-h,g-v,T-M).normalize();else if(s[4].setComponents(c-l,d-h,g-v,T-M).normalize(),e===Ri)s[5].setComponents(c+l,d+h,g+v,T+M).normalize();else if(e===Vr)s[5].setComponents(l,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=yv.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fl.x=s.normal.x>0?t.max.x:t.min.x,Fl.y=s.normal.y>0?t.max.y:t.min.y,Fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},np=new Pe,rc=class i{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(np,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zr=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ip=new Pe,Fh=new zs,Ol=new xs,Bl=new K,cr=class extends dn{constructor(t=new pn,e=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,t.ray.intersectsSphere(Ol)===!1)return;ip.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(ip);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,y=d;m<y;m++){let v=c.getX(m);Bl.fromBufferAttribute(p,v),sp(Bl,v,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let m=h,y=d;m<y;m++)Bl.fromBufferAttribute(p,m),sp(Bl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sp(i,t,e,n,s,r,a){let o=Fh.distanceSqToPoint(i);if(o<e){let l=new K;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var eo=class extends Zn{constructor(t=[],e=dr,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gn=class extends Zn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends Zn{constructor(t,e,n=Ki,s,r,a,o=Kn,l=Kn,c,u=vs,p=1){if(u!==vs&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},no=class extends ys{constructor(t,e=Ki,n=dr,s,r,a=Kn,o=Kn,l,c=vs){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},io=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2));function m(y,v,g,w,S,M,T,f,x,_,N){let C=M/x,L=T/_,k=M/2,H=T/2,R=f/2,B=x+1,z=_+1,Z=0,gt=0,rt=new K;for(let O=0;O<z;O++){let I=O*L-H;for(let _t=0;_t<B;_t++){let xt=_t*C-k;rt[y]=xt*w,rt[v]=I*S,rt[g]=R,c.push(rt.x,rt.y,rt.z),rt[y]=0,rt[v]=0,rt[g]=f>0?1:-1,u.push(rt.x,rt.y,rt.z),p.push(_t/x),p.push(1-O/_),Z+=1}}for(let O=0;O<_;O++)for(let I=0;I<x;I++){let _t=h+I+B*O,xt=h+I+B*(O+1),j=h+(I+1)+B*(O+1),st=h+(I+1)+B*O;l.push(_t,xt,st),l.push(xt,j,st),gt+=6}o.addGroup(d,gt,N),d+=gt,h+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hn=class i extends pn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],d=[],m=0,y=[],v=n/2,g=0;w(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function w(){let M=new K,T=new K,f=0,x=(e-t)/n;for(let _=0;_<=r;_++){let N=[],C=_/r,L=C*(e-t)+t;for(let k=0;k<=s;k++){let H=k/s,R=H*l+o,B=Math.sin(R),z=Math.cos(R);T.x=L*B,T.y=-C*n+v,T.z=L*z,p.push(T.x,T.y,T.z),M.set(B,x,z).normalize(),h.push(M.x,M.y,M.z),d.push(H,1-C),N.push(m++)}y.push(N)}for(let _=0;_<s;_++)for(let N=0;N<r;N++){let C=y[N][_],L=y[N+1][_],k=y[N+1][_+1],H=y[N][_+1];(t>0||N!==0)&&(u.push(C,L,H),f+=3),(e>0||N!==r-1)&&(u.push(L,k,H),f+=3)}c.addGroup(g,f,0),g+=f}function S(M){let T=m,f=new ne,x=new K,_=0,N=M===!0?t:e,C=M===!0?1:-1;for(let k=1;k<=s;k++)p.push(0,v*C,0),h.push(0,C,0),d.push(.5,.5),m++;let L=m;for(let k=0;k<=s;k++){let R=k/s*l+o,B=Math.cos(R),z=Math.sin(R);x.x=N*z,x.y=v*C,x.z=N*B,p.push(x.x,x.y,x.z),h.push(0,C,0),f.x=B*.5+.5,f.y=z*.5*C+.5,d.push(f.x,f.y),m++}for(let k=0;k<s;k++){let H=T+k,R=L+k;M===!0?u.push(R,R+1,H):u.push(R+1,R,H),_+=3}c.addGroup(g,_,M===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},so=class i extends hn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ne:new K);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],a=[],o=new K,l=new Pe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new K)}r[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends wi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ne){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*p+this.aX,c=h*p+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ac=class extends $r{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+p)+(l-o)/p;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var rp=new K,ap=new K,Ch=new yf,Rh=new yf,Ph=new yf,oc=class extends wi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ap.subVectors(s[0],s[1]).add(s[0]),c=ap);let p=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(rp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),v<1e-4&&(v=y),Ch.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,m,y,v),Rh.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,m,y,v),Ph.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,m,y,v)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),Rh.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),Ph.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return n.set(Ch.calc(l),Rh.calc(l),Ph.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function op(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function _v(i,t){let e=1-i;return e*e*t}function Mv(i,t){return 2*(1-i)*i*t}function bv(i,t){return i*i*t}function Va(i,t,e,n){return _v(i,t)+Mv(i,e)+bv(i,n)}function Sv(i,t){let e=1-i;return e*e*e*t}function wv(i,t){let e=1-i;return 3*e*e*i*t}function Tv(i,t){return 3*(1-i)*i*i*t}function Av(i,t){return i*i*i*t}function Wa(i,t,e,n,s){return Sv(i,t)+wv(i,e)+Tv(i,n)+Av(i,s)}var ro=class extends wi{constructor(t=new ne,e=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ne){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(t,s.x,r.x,a.x,o.x),Wa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends wi{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wa(t,s.x,r.x,a.x,o.x),Wa(t,s.y,r.y,a.y,o.y),Wa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ao=class extends wi{constructor(t=new ne,e=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ne){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ne){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends wi{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends wi{constructor(t=new ne,e=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ne){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Va(t,s.x,r.x,a.x),Va(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends wi{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Va(t,s.x,r.x,a.x),Va(t,s.y,r.y,a.y),Va(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ne){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(op(o,l.x,c.x,u.x,p.x),op(o,l.y,c.y,u.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ne().fromArray(s))}return this}},lp=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:oc,CubicBezierCurve:ro,CubicBezierCurve3:lc,EllipseCurve:$r,LineCurve:ao,LineCurve3:cc,QuadraticBezierCurve:oo,QuadraticBezierCurve3:uc,SplineCurve:lo}),hc=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new lp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},co=class extends hc{constructor(t){super(),this.type="Path",this.currentPoint=new ne,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ao(this.currentPoint.clone(),new ne(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oo(this.currentPoint.clone(),new ne(t,e),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ro(this.currentPoint.clone(),new ne(t,e),new ne(n,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new $r(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jr=class extends co{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new co().fromJSON(s))}return this}};function Ev(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=e0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Lv(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,p=l;for(let h=e;h<s;h+=e){let d=i[h],m=i[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>p&&(p=m)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return uo(r,a,e,o,l,c,0),a}function e0(i,t,e,n,s){let r;if(s===Vv(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cp(a/n|0,i[a],i[a+1],r);return r&&jr(r,r.next)&&(fo(r),r=r.next),r}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||Cn(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function uo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ov(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rv(i,n,s,r):Cv(i)){t.push(l.i,i.i,c.i),fo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Pv(ur(i),t),uo(i,t,e,n,s,r,2)):a===2&&Iv(i,t,e,n,s,r):uo(ur(i),t,e,n,s,r,1);break}}}function Cv(i){let t=i.prev,e=i,n=i.next;if(Cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),p=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=p&&m.y<=d&&za(s,o,r,l,a,c,m.x,m.y)&&Cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,p=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,p,h),y=Math.max(o,l,c),v=Math.max(u,p,h),g=Oh(d,m,t,e,n),w=Oh(y,v,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=w;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=v&&S!==s&&S!==a&&za(o,u,l,p,c,h,S.x,S.y)&&Cn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=y&&M.y>=m&&M.y<=v&&M!==s&&M!==a&&za(o,u,l,p,c,h,M.x,M.y)&&Cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=v&&S!==s&&S!==a&&za(o,u,l,p,c,h,S.x,S.y)&&Cn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=w;){if(M.x>=d&&M.x<=y&&M.y>=m&&M.y<=v&&M!==s&&M!==a&&za(o,u,l,p,c,h,M.x,M.y)&&Cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Pv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!jr(n,s)&&i0(n,e,e.next,s)&&ho(n,s)&&ho(s,n)&&(t.push(n.i,e.i,s.i),fo(e),fo(e.next),e=i=s),e=e.next}while(e!==i);return ur(e)}function Iv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kv(a,o)){let l=s0(a,o);a=ur(a,a.next),l=ur(l,l.next),uo(a,t,e,n,s,r,0),uo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Lv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=e0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zv(c))}s.sort(Dv);for(let r=0;r<s.length;r++)e=Nv(s[r],e);return e}function Dv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Nv(i,t){let e=Uv(i,t);if(!e)return t;let n=s0(e,i);return ur(n,n.next),ur(e,e.next)}function Uv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(jr(i,e))return e;do{if(jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&n0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);ho(e,i)&&(p<u||p===u&&(e.x>a.x||e.x===a.x&&Fv(a,e)))&&(a=e,u=p)}e=e.next}while(e!==o);return a}function Fv(i,t){return Cn(i.prev,i,t.prev)<0&&Cn(t.next,i,i.next)<0}function Ov(i,t,e,n){let s=i;do s.z===0&&(s.z=Oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bv(s)}function Bv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function n0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function za(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&n0(i,t,e,n,s,r,a,o)}function kv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hv(i,t)&&(ho(i,t)&&ho(t,i)&&Gv(i,t)&&(Cn(i.prev,i,t.prev)||Cn(i,t.prev,t))||jr(i,t)&&Cn(i.prev,i,i.next)>0&&Cn(t.prev,t,t.next)>0)}function Cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function i0(i,t,e,n){let s=kl(Cn(i,t,e)),r=kl(Cn(i,t,n)),a=kl(Cn(e,n,i)),o=kl(Cn(e,n,t));return!!(s!==r&&a!==o||s===0&&zl(i,e,t)||r===0&&zl(i,n,t)||a===0&&zl(e,i,n)||o===0&&zl(e,t,n))}function zl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function kl(i){return i>0?1:i<0?-1:0}function Hv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&i0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ho(i,t){return Cn(i.prev,i,i.next)<0?Cn(i,t,i.next)>=0&&Cn(i,i.prev,t)>=0:Cn(i,t,i.prev)<0||Cn(i,i.next,t)<0}function Gv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function s0(i,t){let e=Bh(i.i,i.x,i.y),n=Bh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cp(i,t,e,n){let s=Bh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zh=class{static triangulate(t,e,n=2){return Ev(t,e,n)}},Hr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];up(t),hp(n,t);let a=t.length;e.forEach(up);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,hp(n,e[l]);let o=zh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function up(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var De=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=t/o,h=e/l,d=[],m=[],y=[],v=[];for(let g=0;g<u;g++){let w=g*h-a;for(let S=0;S<c;S++){let M=S*p-r;m.push(M,-w,0),y.push(0,0,1),v.push(S/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let S=w+c*g,M=w+c*(g+1),T=w+1+c*(g+1),f=w+1+c*g;d.push(S,M,f),d.push(M,T,f)}this.setIndex(d),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var po=class i extends pn{constructor(t=new Jr([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2));function c(u){let p=s.length/3,h=u.extractPoints(e),d=h.shape,m=h.holes;Hr.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,g=m.length;v<g;v++){let w=m[v];Hr.isClockWise(w)===!0&&(m[v]=w.reverse())}let y=Hr.triangulateShape(d,m);for(let v=0,g=m.length;v<g;v++){let w=m[v];d=d.concat(w)}for(let v=0,g=d.length;v<g;v++){let w=d[v];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let v=0,g=y.length;v<g;v++){let w=y[v],S=w[0]+p,M=w[1]+p,T=w[2]+p;n.push(S,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Wv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var mo=class i extends pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new K,h=new K,d=[],m=[],y=[],v=[];for(let g=0;g<=n;g++){let w=[],S=g/n,M=a+S*o,T=t*Math.cos(M),f=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let N=_/e,C=s+N*r;p.x=-f*Math.cos(C),p.y=T,p.z=f*Math.sin(C),m.push(p.x,p.y,p.z),h.copy(p).normalize(),y.push(h.x,h.y,h.z),v.push(N+x,1-S),w.push(c++)}u.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let S=u[g][w+1],M=u[g][w],T=u[g+1][w],f=u[g+1][w+1];(g!==0||a>0)&&d.push(S,M,f),(g!==n-1||l<Math.PI)&&d.push(M,T,f)}this.setIndex(d),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fp(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ai(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function fp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _f(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var r0={clone:mr,merge:ai},Yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Xv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fc=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yn=class extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dc=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hr=class extends Li{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Kt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mc=class extends ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,o=2*e-n;break;case Uh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=t,l=2*n-e;break;case Uh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,v=y*m,g=-h*v+2*h*y-h*m,w=(1+h)*v+(-1.5-2*h)*y+(-.5+h)*m+1,S=(-1-d)*v+(1.5+d)*y+.5*m,M=d*v-d*y;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+w*a[c+T]+S*a[l+T]+M*a[p+T];return r}},gc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),p=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*u;return r}},vc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends ks{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(n-e)/(s-e),y=1-m;for(let v=0;v!==o;++v)r[v]=a[c+v]*y+a[l+v]*m;return r}let h=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[c+m],v=a[l+m],g=d*h+m*2,w=p[g],S=p[g+1],M=t*h+m*2,T=u[M],f=u[M+1],x=Zv(n,e,w,T,s);r[m]=a0(x,y,S,f,v)}return r}};function a0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Kv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=a0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Hl(t.settings)&&(n.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Wl:e=this.InterpolantFactoryMethodSmooth;break;case Lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Hl(this.settings)&&(dp(this.settings.inTangents,t),dp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Hl(this.settings)&&(pp(this.settings.inTangents,t),pp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,h=p-n,d=p+n;for(let m=0;m!==n;++m){let y=e[p+m];if(y!==e[h+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=tc;var Hs=class extends Ti{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Xa;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="color";var _c=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="number";var Mc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Ti{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Xa;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="vector";var Sc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let d=c[p],m=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},o0=new Sc,wc=class{constructor(t){this.manager=t!==void 0?t:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vo=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ih=new Pe,mp=new K,gp=new K,xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(mp),gp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gl=new K,Vl=new Rn,Qi=new K,yo=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gl,Vl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Gl,Vl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new K,vp=new ne,xp=new ne,Hn=class extends yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,vp,xp),e.subVectors(xp,vp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kh=class extends xo{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},ta=class extends Qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fr=class extends yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hh=class extends xo{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=class extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Br=-90,zr=1,na=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new Hn(Br,zr,t,e);r.layers=this.layers,this.add(r);let a=new Hn(Br,zr,t,e);a.layers=this.layers,this.add(a);let o=new Hn(Br,zr,t,e);o.layers=this.layers,this.add(o);let l=new Hn(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new Hn(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Tc=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mf="\\[\\]\\.:\\/",$v=new RegExp("["+Mf+"]","g"),bf="[^"+Mf+"]",Jv="[^"+Mf.replace("\\.","")+"]",jv=/((?:WC+[\/:])*)/.source.replace("WC",bf),Qv=/(WCOD+)?/.source.replace("WCOD",Jv),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bf),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bf),nx=new RegExp("^"+jv+Qv+tx+ex+"$"),ix=["material","materials","bones","map"],Gh=class{constructor(t,e,n){let s=n||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_n=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($v,"")}static parseTrackName(t){let e=nx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Gh;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);var yp=new Pe,_o=class{constructor(t,e,n=0,s=1/0){this.ray=new zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yp),this}intersectObject(t,e=!0,n=[]){return Vh(t,this,n,e),n.sort(_p),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vh(t[s],this,n,e);return n.sort(_p),n}};function _p(i,t){return i.distance-t.distance}function Vh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Vh(r[a],t,e,!0)}}var ia=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cf=class Cf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cf.prototype.isMatrix2=!0;var Wh=Cf;var Mo=class extends qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Sf(i,t,e,n){let s=sx(n);switch(e){case lf:return i*t;case Fc:return i*t/s.components*s.byteLength;case Oc:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case Bc:return i*t*2/s.components*s.byteLength;case cf:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case zc:return i*t*4/s.components*s.byteLength;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:case Vc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Gc:return Math.max(i,8)*Math.max(t,8)/2;case Wc:case Xc:case qc:case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:case Io:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case iu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ru:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case au:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ou:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uu:case hu:case fu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case du:case pu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lo:case mu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sx(i){switch(i){case ri:case sf:return{byteLength:1,components:1};case oa:case rf:case Ai:return{byteLength:2,components:1};case Nc:case Uc:return{byteLength:2,components:4};case Ki:case Dc:case Fi:return{byteLength:4,components:1};case af:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function R0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ax(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<p.length;d++){let m=p[h],y=p[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,p[h]=y)}p.length=h+1;for(let d=0,m=p.length;d<m;d++){let y=p[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lx=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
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
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Px=`#define PI 3.141592653589793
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
} // validated`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`uniform sampler2D dfgLUT;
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
}`,r1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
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
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform float backgroundBlurriness;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,Sy=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Ey=`#define NORMAL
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
}`,Cy=`#define PHONG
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
}`,Ry=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:ox,alphahash_pars_fragment:lx,alphamap_fragment:cx,alphamap_pars_fragment:ux,alphatest_fragment:hx,alphatest_pars_fragment:fx,aomap_fragment:dx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:vx,beginnormal_vertex:xx,bsdfs:yx,iridescence_fragment:_x,bumpmap_pars_fragment:Mx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Tx,color_fragment:Ax,color_pars_fragment:Ex,color_pars_vertex:Cx,color_vertex:Rx,common:Px,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Lx,displacementmap_vertex:Dx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Ux,colorspace_fragment:Fx,colorspace_pars_fragment:Ox,envmap_fragment:Bx,envmap_common_pars_fragment:zx,envmap_pars_fragment:kx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:jx,envmap_vertex:Gx,fog_vertex:Vx,fog_pars_vertex:Wx,fog_fragment:Xx,fog_pars_fragment:Yx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Kx,lights_lambert_fragment:Zx,lights_lambert_pars_fragment:$x,lights_pars_begin:Jx,lights_toon_fragment:Qx,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:a1,lights_fragment_end:o1,lightprobes_pars_fragment:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:x1,morphinstance_vertex:y1,morphcolor_vertex:_1,morphnormal_vertex:M1,morphtarget_pars_vertex:b1,morphtarget_vertex:S1,normal_fragment_begin:w1,normal_fragment_maps:T1,normal_pars_fragment:A1,normal_pars_vertex:E1,normal_vertex:C1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:N1,packing:U1,premultiplied_alpha_fragment:F1,project_vertex:O1,dithering_fragment:B1,dithering_pars_fragment:z1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:V1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:Y1,skinning_pars_vertex:q1,skinning_vertex:K1,skinnormal_vertex:Z1,specularmap_fragment:$1,specularmap_pars_fragment:J1,tonemapping_fragment:j1,tonemapping_pars_fragment:Q1,transmission_fragment:ty,transmission_pars_fragment:ey,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:uy,cube_frag:hy,depth_vert:fy,depth_frag:dy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:vy,linedashed_vert:xy,linedashed_frag:yy,meshbasic_vert:_y,meshbasic_frag:My,meshlambert_vert:by,meshlambert_frag:Sy,meshmatcap_vert:wy,meshmatcap_frag:Ty,meshnormal_vert:Ay,meshnormal_frag:Ey,meshphong_vert:Cy,meshphong_frag:Ry,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Ny,points_frag:Uy,shadow_vert:Fy,shadow_frag:Oy,sprite_vert:By,sprite_frag:zy},pe={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},ss={basic:{uniforms:ai([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:ai([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:ai([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:ai([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:ai([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:ai([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:ai([pe.points,pe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:ai([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:ai([pe.common,pe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:ai([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:ai([pe.sprite,pe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:ai([pe.common,pe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:ai([pe.lights,pe.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ss.physical={uniforms:ai([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var vu={r:0,b:0,g:0},ky=new Pe,P0=new Le;P0.set(-1,0,0,0,1,0,0,0,1);function Hy(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,u=null,p=0,h=null;function d(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let M=w.backgroundBlurriness>0;S=t.get(S,M)}return S}function m(w){let S=!1,M=d(w);M===null?v(a,o):M&&M.isColor&&(v(M,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new he(new He(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:mr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,f,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(P0),c.material.toneMapped=Ze.getTransfer(M.colorSpace)!==ln,(u!==M||p!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new he(new De(2,2),new Te({name:"BackgroundMaterial",uniforms:mr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(M.colorSpace)!==ln,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,p=M.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(vu,_f(i)),e.buffers.color.setClear(vu.r,vu.g,vu.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:m,addToRenderList:y,dispose:g}}function Gy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(L,k,H,R,B){let z=!1,Z=p(L,R,H,k);r!==Z&&(r=Z,c(r.object)),z=d(L,R,H,B),z&&m(L,R,H,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(L,k,H,R),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function p(L,k,H,R){let B=R.wireframe===!0,z=n[k.id];z===void 0&&(z={},n[k.id]=z);let Z=L.isInstancedMesh===!0?L.id:0,gt=z[Z];gt===void 0&&(gt={},z[Z]=gt);let rt=gt[H.id];rt===void 0&&(rt={},gt[H.id]=rt);let O=rt[B];return O===void 0&&(O=h(l()),rt[B]=O),O}function h(L){let k=[],H=[],R=[];for(let B=0;B<e;B++)k[B]=0,H[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:H,attributeDivisors:R,object:L,attributes:{},index:null}}function d(L,k,H,R){let B=r.attributes,z=k.attributes,Z=0,gt=H.getAttributes();for(let rt in gt)if(gt[rt].location>=0){let I=B[rt],_t=z[rt];if(_t===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor)),I===void 0||I.attribute!==_t||_t&&I.data!==_t.data)return!0;Z++}return r.attributesNum!==Z||r.index!==R}function m(L,k,H,R){let B={},z=k.attributes,Z=0,gt=H.getAttributes();for(let rt in gt)if(gt[rt].location>=0){let I=z[rt];I===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(I=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(I=L.instanceColor));let _t={};_t.attribute=I,I&&I.data&&(_t.data=I.data),B[rt]=_t,Z++}r.attributes=B,r.attributesNum=Z,r.index=R}function y(){let L=r.newAttributes;for(let k=0,H=L.length;k<H;k++)L[k]=0}function v(L){g(L,0)}function g(L,k){let H=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;H[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),B[L]!==k&&(i.vertexAttribDivisor(L,k),B[L]=k)}function w(){let L=r.newAttributes,k=r.enabledAttributes;for(let H=0,R=k.length;H<R;H++)k[H]!==L[H]&&(i.disableVertexAttribArray(H),k[H]=0)}function S(L,k,H,R,B,z,Z){Z===!0?i.vertexAttribIPointer(L,k,H,B,z):i.vertexAttribPointer(L,k,H,R,B,z)}function M(L,k,H,R){y();let B=R.attributes,z=H.getAttributes(),Z=k.defaultAttributeValues;for(let gt in z){let rt=z[gt];if(rt.location>=0){let O=B[gt];if(O===void 0&&(gt==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),gt==="instanceColor"&&L.instanceColor&&(O=L.instanceColor)),O!==void 0){let I=O.normalized,_t=O.itemSize,xt=t.get(O);if(xt===void 0)continue;let j=xt.buffer,st=xt.type,ft=xt.bytesPerElement,Lt=st===i.INT||st===i.UNSIGNED_INT||O.gpuType===Dc;if(O.isInterleavedBufferAttribute){let q=O.data,Ht=q.isInterleavedBuffer===!0?q.stride:q.itemSize,re=O.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let zt=0;zt<rt.locationSize;zt++)g(rt.location+zt,q.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let zt=0;zt<rt.locationSize;zt++)v(rt.location+zt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let zt=0;zt<rt.locationSize;zt++)S(rt.location+zt,_t/rt.locationSize,st,I,Ht*ft,(re+_t/rt.locationSize*zt)*ft,Lt)}else{if(O.isInstancedBufferAttribute){for(let q=0;q<rt.locationSize;q++)g(rt.location+q,O.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let q=0;q<rt.locationSize;q++)v(rt.location+q);i.bindBuffer(i.ARRAY_BUFFER,j);for(let q=0;q<rt.locationSize;q++)S(rt.location+q,_t/rt.locationSize,st,I,_t*ft,_t/rt.locationSize*q*ft,Lt)}}else if(Z!==void 0){let I=Z[gt];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(rt.location,I);break;case 3:i.vertexAttrib3fv(rt.location,I);break;case 4:i.vertexAttrib4fv(rt.location,I);break;default:i.vertexAttrib1fv(rt.location,I)}}}}w()}function T(){N();for(let L in n){let k=n[L];for(let H in k){let R=k[H];for(let B in R){let z=R[B];for(let Z in z)u(z[Z].object),delete z[Z];delete R[B]}}delete n[L]}}function f(L){if(n[L.id]===void 0)return;let k=n[L.id];for(let H in k){let R=k[H];for(let B in R){let z=R[B];for(let Z in z)u(z[Z].object),delete z[Z];delete R[B]}}delete n[L.id]}function x(L){for(let k in n){let H=n[k];for(let R in H){let B=H[R];if(B[L.id]===void 0)continue;let z=B[L.id];for(let Z in z)u(z[Z].object),delete z[Z];delete B[L.id]}}}function _(L){for(let k in n){let H=n[k],R=L.isInstancedMesh===!0?L.id:0,B=H[R];if(B!==void 0){for(let z in B){let Z=B[z];for(let gt in Z)u(Z[gt].object),delete Z[gt];delete B[z]}delete H[R],Object.keys(H).length===0&&delete n[k]}}}function N(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:f,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:v,disableUnusedAttributes:w}}function Vy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let _=x===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Fi&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),f=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:f}}function Xy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mi,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||n!==0||s;return s=h,n=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=u(p,h,0)},this.setState=function(p,h,d){let m=p.clippingPlanes,y=p.clipIntersection,v=p.clipShadows,g=i.get(p);if(!s||m===null||m.length===0||r&&!v)r?u(null):c();else{let w=r?0:n,S=w*4,M=g.clippingState||null;l.value=M,M=u(m,h,S,d);for(let T=0;T!==S;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,h,d,m){let y=p!==null?p.length:0,v=null;if(y!==0){if(v=l.value,m!==!0||v===null){let g=d+y*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(v===null||v.length<g)&&(v=new Float32Array(g));for(let S=0,M=d;S!==y;++S,M+=4)a.copy(p[S]).applyMatrix4(w,o),a.normal.toArray(v,M),v[M+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,v}}var Uo=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:_s});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===Ms&&(e.minFilter=Ln),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},l0=256,Yy=3,qy=20,I0=256,L0=16,Ky=3,Zy=new K,$y=new Kt,yu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new he(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor($y));let v=new na(n,s,u);return v.position.copy(o),v.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(l0,gf(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===aa?this._setSize(t.image.length===0?l0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=c0(t,!1,!1),n=Math.log2(t)-Yy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=c0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=h0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=u0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jy(),this._integrationMaterial=jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/L0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ky)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(I0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function c0(i,t,e){return new Uo(i,{minFilter:Ms,generateMipmaps:t,type:Ai,colorSpace:Ya,depthBuffer:e})}function Fo(i,t,e){return new Te({name:i,uniforms:t,vertexShader:Ge.cube_vert,fragmentShader:e,side:Jn,blending:_s,depthTest:!1,depthWrite:!1})}function Jy(){return Fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${I0}u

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
	`)}function jy(){return Fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:L0}},`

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
	`)}function Qy(){return Fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qy}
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
	`)}function u0(){return Fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function h0(){return Fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function t_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Pc||d===Ic)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new Uo(m.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Pc||d===Ic,y=d===dr||d===aa;if(m||y){let v=e.get(h),g=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new yu(i)),v=m?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{let w=h.image;return m&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new yu(i)),v=m?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function o(h,d){return d===Pc?h.mapping=dr:d===Ic&&(h.mapping=aa),h}function l(h){let d=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function e_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ka("WebGLRenderer: "+n+" extension not supported."),s}}}function n_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let v in y)t.update(y[v],i.ARRAY_BUFFER)}function p(m){let y=m.index,v=m.attributes.position,g=0;if(v===void 0)return;let w=y!==null?y.array.length:v.array.length/3-1,S=v.count>=65535?Qa:ja,M=new S(Math.ceil(w/3)*6,1),T=M.array;if(y!==null){let x=y.array;g=y.version;for(let _=0,N=0;_<w;_+=3){let C=x[_+0],L=x[_+1],k=x[_+2];T[N++]=C,T[N++]=L,T[N++]=L,T[N++]=k,T[N++]=k,T[N++]=C}}else{g=v.version;for(let x=0,_=0;x<w;x+=3){let N=x+0,C=x+1,L=x+2;T[_++]=N,T[_++]=C,T[_++]=C,T[_++]=L,T[_++]=L,T[_++]=N}}M.version=g;let f=r.get(m);f&&t.remove(f),r.set(m,M)}function h(m){let y=r.get(m);if(y){let v=m.index;v!==null&&y.version<v.version&&p(m)}else p(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function i_(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*a),e.update(h,n,1)}function c(p,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,p*a,d),e.update(h,n,d))}function u(p,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,d);let y=0;for(let v=0;v<d;v++)y+=h[v];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function s_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r_(i,t,e){let n=new WeakMap,s=new sn;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==p){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let f=new Float32Array(M*T*4*p),x=new $a(f,M,T,p);x.type=Fi,x.needsUpdate=!0;let _=S*4;for(let C=0;C<p;C++){let L=v[C],k=g[C],H=w[C],R=M*T*4*C;for(let B=0;B<L.count;B++){let z=B*_;d===!0&&(s.fromBufferAttribute(L,B),f[R+z+0]=s.x,f[R+z+1]=s.y,f[R+z+2]=s.z,f[R+z+3]=0),m===!0&&(s.fromBufferAttribute(k,B),f[R+z+4]=s.x,f[R+z+5]=s.y,f[R+z+6]=s.z,f[R+z+7]=0),y===!0&&(s.fromBufferAttribute(H,B),f[R+z+8]=s.x,f[R+z+9]=s.y,f[R+z+10]=s.z,f[R+z+11]=H.itemSize===4?s.w:1)}}h={count:p,texture:x,size:new ne(M,T)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function a_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var o_={[$h]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[tf]:"AGX_TONE_MAPPING",[ef]:"NEUTRAL_TONE_MAPPING",[Qh]:"CUSTOM_TONE_MAPPING"};function l_(i,t,e,n,s,r){let a=new $n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new pn;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let p=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new he(u,p),d=new fr(-1,1,1,-1,0,1),m=null,y=null,v=!1,g,w=null,S=[],M=!1;this.setSize=function(T,f){a.setSize(T,f),o!==null&&o.setSize(T,f),l!==null&&l.setSize(T,f);for(let x=0;x<S.length;x++){let _=S[x];_.setSize&&_.setSize(T,f)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let f=a.width,x=a.height;S.length>0&&o===null&&(o=new $n(f,x,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new $n(f,x,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&S.some(N=>N.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new ys(f,x),r===!0&&(c.format=bs,c.type=pr)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let N=0;N<S.length;N++){let C=S[N];C.setSize&&C.setSize(f,x),_&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,f){if(v||T.toneMapping===Ui&&S.length===0)return!1;if(w=f,f!==null){let x=f.width,_=f.height;(a.width!==x||a.height!==_)&&this.setSize(x,_)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Ui,!0},this.hasRenderPass=function(){return M},this.end=function(T,f){T.toneMapping=g,v=!0;let x=a,_=o;for(let N=0;N<S.length;N++){let C=S[N];C.enabled!==!1&&(C.render(T,_,x,f),C.needsSwap!==!1&&(x=_,_=_===o?l:o))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,p.defines={},Ze.getTransfer(m)===ln&&(p.defines.SRGB_TRANSFER="");let N=o_[y];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(w),T.render(h,d),w=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var D0=new Zn,N0=new ys(1,1),U0=new no(1),F0=new $a,O0=new ic,B0=new eo,f0=[],d0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=f0[s];if(r===void 0&&(r=new Float32Array(s),f0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mu(i,t){let e=d0[t];e===void 0&&(e=new Int32Array(t),d0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;g0.set(n),i.uniformMatrix2fv(this.addr,!1,g0),Wn(e,n)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;m0.set(n),i.uniformMatrix3fv(this.addr,!1,m0),Wn(e,n)}}function m_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;p0.set(n),i.uniformMatrix4fv(this.addr,!1,p0),Wn(e,n)}}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function bu(i){return i.version===0&&(i.compareFunction=ff,i.needsUpdate=!0),i}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bu(N0):r=D0,e.setTexture2D(t||r,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||O0,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bu(U0):r=B0,e.setTextureCube(t||r,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||F0,s)}function C_(i){switch(i){case 5126:return c_;case 35664:return u_;case 35665:return h_;case 35666:return f_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return v_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return __;case 36294:return M_;case 36295:return b_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return E_}}function R_(i,t){i.uniform1fv(this.addr,t)}function P_(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function I_(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function L_(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function D_(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N_(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U_(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F_(i,t){i.uniform1iv(this.addr,t)}function O_(i,t){i.uniform2iv(this.addr,t)}function B_(i,t){i.uniform3iv(this.addr,t)}function z_(i,t){i.uniform4iv(this.addr,t)}function k_(i,t){i.uniform1uiv(this.addr,t)}function H_(i,t){i.uniform2uiv(this.addr,t)}function G_(i,t){i.uniform3uiv(this.addr,t)}function V_(i,t){i.uniform4uiv(this.addr,t)}function W_(i,t,e){let n=this.cache,s=t.length,r=Mu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bu(N0):a=D0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function X_(i,t,e){let n=this.cache,s=t.length,r=Mu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||O0,r[a])}function Y_(i,t,e){let n=this.cache,s=t.length,r=Mu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bu(U0):a=B0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function q_(i,t,e){let n=this.cache,s=t.length,r=Mu(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||F0,r[a])}function K_(i){switch(i){case 5126:return R_;case 35664:return P_;case 35665:return I_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return k_;case 36294:return H_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return q_}}var If=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}},Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}},Df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function v0(i,t){i.seq.push(t),i.map[t.id]=t}function Z_(i,t,e){let n=i.name,s=n.length;for(Rf.lastIndex=0;;){let r=Rf.exec(n),a=Rf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){v0(e,c===void 0?new If(o,i,t):new Lf(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Df(o),v0(e,p)),e=p}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Z_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function x0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $_=37297,J_=0;function j_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var y0=new Le;function Q_(i){Ze._getMatrix(y0,Ze.workingColorSpace,i);let t=`mat3( ${y0.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(i)){case qa:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+j_(i.getShaderSource(t),o)}else return r}function tM(i,t){let e=Q_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eM={[$h]:"Linear",[Jh]:"Reinhard",[jh]:"Cineon",[To]:"ACESFilmic",[tf]:"AgX",[ef]:"Neutral",[Qh]:"Custom"};function nM(i,t){let e=eM[t];return e===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xu=new K;function iM(){Ze.getLuminanceCoefficients(xu);let i=xu.x.toFixed(4),t=xu.y.toFixed(4),e=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function rM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function No(i){return i!==""}function M0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nf(i){return i.replace(oM,lM)}function lM(i,t){let e=Ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nf(e)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S0(i){return i.replace(cM,uM)}function uM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function w0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var hM={[bo]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function fM(i){return hM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dM={[aa]:"ENVMAP_MODE_REFRACTION"};function pM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mM={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Bp]:"ENVMAP_BLENDING_MIX",[zp]:"ENVMAP_BLENDING_ADD"};function gM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mM[i.combine]||"ENVMAP_BLENDING_NONE"}function vM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=pM(e),p=gM(e),h=sM(e),d=rM(r),m=s.createProgram(),y,v,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(No).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(No).join(`
`),v.length>0&&(v+=`
`)):(y=[w0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),v=[w0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Ge.tonemapping_pars_fragment:"",e.toneMapping!==Ui?nM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,tM("linearToOutputTexel",e.outputColorSpace),iM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),a=Nf(a),a=M0(a,e),a=b0(a,e),o=Nf(o),o=M0(o,e),o=b0(o,e),a=S0(a),o=S0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",e.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=g+y+a,S=g+v+o,M=x0(s,s.VERTEX_SHADER,w),T=x0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function f(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(T)||"",R=L.trim(),B=k.trim(),z=H.trim(),Z=!0,gt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let rt=_0(s,M,"vertex"),O=_0(s,T,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+rt+`
`+O)}else R!==""?Ce("WebGLProgram: Program Info Log:",R):(B===""||z==="")&&(gt=!1);gt&&(C.diagnostics={runnable:Z,programLog:R,vertexShader:{log:B,prefix:y},fragmentShader:{log:z,prefix:v}})}s.deleteShader(M),s.deleteShader(T),x=new ca(s,m),_=aM(s,m)}let x;this.getUniforms=function(){return x===void 0&&f(this),x};let _;this.getAttributes=function(){return _===void 0&&f(this),_};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,$_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var xM=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ff(t),e.set(t,n)),n}},Ff=class{constructor(t){this.id=xM++,this.code=t,this.usedTimes=0}};function yM(i){return i===Xs||i===Io||i===Lo}function _M(i,t,e,n,s,r){let a=new qr,o=new Uf,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,N,C,L,k){let H=C.fog,R=L.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||B,z),gt=h[x.type],rt=n.precision;x.precision!==null&&(rt=n.getMaxPrecision(x.precision),rt!==x.precision&&Ce("WebGLProgram.getParameters:",x.precision,"not supported, using",rt,"instead."));let O=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,I=O!==void 0?O.length:0,_t=0;R.morphAttributes.position!==void 0&&(_t=1),R.morphAttributes.normal!==void 0&&(_t=2),R.morphAttributes.color!==void 0&&(_t=3);let xt,j,st,ft;if(gt){let pt=ss[gt];xt=pt.vertexShader,j=pt.fragmentShader}else{xt=x.vertexShader,j=x.fragmentShader;let pt=o.getVertexShaderStage(x),et=o.getFragmentShaderStage(x);o.update(x,pt,et),st=pt.id,ft=et.id}let Lt=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),Ht=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,zt=!!x.map,Jt=!!x.matcap,Wt=!!Z,Ut=Wt&&Z.isPMREMTexture===!0,Gt=!!x.aoMap,oe=!!x.lightMap,ce=!!x.bumpMap&&x.wireframe===!1,jt=!!x.normalMap,ee=!!x.displacementMap,$t=!!x.emissiveMap,me=!!x.metalnessMap,ie=!!x.roughnessMap,_e=x.anisotropy>0,J=x.clearcoat>0,Me=x.diffuseRoughness>0,ge=x.dispersion>0,fe=x.retroreflectivity>0,Vt=x.iridescence>0,St=x.sheen>0,Xt=x.transmission>0,Qt=_e&&!!x.anisotropyMap,D=J&&!!x.clearcoatMap,b=J&&!!x.clearcoatNormalMap,G=J&&!!x.clearcoatRoughnessMap,ct=Me&&!!x.diffuseRoughnessMap,Q=Vt&&!!x.iridescenceMap,Pt=Vt&&!!x.iridescenceThicknessMap,Ot=St&&!!x.sheenColorMap,Mt=St&&!!x.sheenRoughnessMap,Rt=!!x.specularMap,Ft=!!x.specularColorMap,W=!!x.specularIntensityMap,It=Xt&&!!x.transmissionMap,V=Xt&&!!x.thicknessMap,P=!!x.gradientMap,U=!!x.alphaMap,X=x.alphaTest>0,dt=!!x.alphaHash,$=!!x.extensions,it=Ui;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=i.toneMapping);let mt=Ut?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Dt={shaderID:gt,shaderType:x.type,shaderName:x.name,vertexShader:xt,fragmentShader:j,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:rt,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&L.instanceColor!==null,instancingMorph:Ht&&L.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:Jt,envMap:Wt,envMapMode:Wt&&Z.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?mt.length-1:null,envMapSize:Ut?mt[0].width:null,aoMap:Gt,lightMap:oe,bumpMap:ce,normalMap:jt,displacementMap:ee,emissiveMap:$t,normalMapObjectSpace:jt&&x.normalMapType===Gp,normalMapTangentSpace:jt&&x.normalMapType===la,packedNormalMap:jt&&x.normalMapType===la&&yM(x.normalMap.format),metalnessMap:me,roughnessMap:ie,anisotropy:_e,anisotropyMap:Qt,clearcoat:J,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Me,diffuseRoughnessMap:ct,dispersion:ge,retroreflection:fe,iridescence:Vt,iridescenceMap:Q,iridescenceThicknessMap:Pt,sheen:St,sheenColorMap:Ot,sheenRoughnessMap:Mt,specularMap:Rt,specularColorMap:Ft,specularIntensityMap:W,transmission:Xt,transmissionMap:It,thicknessMap:V,gradientMap:P,opaque:x.transparent===!1&&x.blending===ra&&x.alphaToCoverage===!1,alphaMap:U,alphaTest:X,alphaHash:dt,combine:x.combine,mapUv:zt&&d(x.map.channel),aoMapUv:Gt&&d(x.aoMap.channel),lightMapUv:oe&&d(x.lightMap.channel),bumpMapUv:ce&&d(x.bumpMap.channel),normalMapUv:jt&&d(x.normalMap.channel),displacementMapUv:ee&&d(x.displacementMap.channel),emissiveMapUv:$t&&d(x.emissiveMap.channel),metalnessMapUv:me&&d(x.metalnessMap.channel),roughnessMapUv:ie&&d(x.roughnessMap.channel),anisotropyMapUv:Qt&&d(x.anisotropyMap.channel),clearcoatMapUv:D&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&d(x.sheenRoughnessMap.channel),specularMapUv:Rt&&d(x.specularMap.channel),specularColorMapUv:Ft&&d(x.specularColorMap.channel),specularIntensityMapUv:W&&d(x.specularIntensityMap.channel),transmissionMapUv:It&&d(x.transmissionMap.channel),thicknessMapUv:V&&d(x.thicknessMap.channel),alphaMapUv:U&&d(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(jt||_e),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(zt||U),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:q,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:_t,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:k.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===ln,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===ln,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qe,flipSided:x.side===Jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&x.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function y(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)_.push(N),_.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(v(_,x),g(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function v(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function w(x){let _=h[x.type],N;if(_){let C=ss[_];N=r0.clone(C.uniforms)}else N=x.uniforms;return N}function S(x,_){let N=u.get(_);return N!==void 0?++N.usedTimes:(N=new vM(i,_,x,s),c.push(N),u.set(_,N)),N}function M(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function f(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:w,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:f}}function MM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function T0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function A0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,y,v,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:v,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=d,w.material=m,w.materialVariant=a(h),w.groupOrder=y,w.renderOrder=h.renderOrder,w.z=v,w.group=g),t++,w}function l(h,d,m,y,v,g,w){w.reversedDepth===!0&&(v=-v);let S=o(h,d,m,y,v,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(h,d,m,y,v,g){let w=o(h,d,m,y,v,g);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function u(h,d){e.length>1&&e.sort(h||bM),n.length>1&&n.sort(d||T0),s.length>1&&s.sort(d||T0)}function p(){for(let h=t,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function SM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new A0,i.set(n,[a])):s>=r.length?(a=new A0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Kt};break;case"SpotLight":e={position:new K,direction:new K,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function TM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var AM=0;function EM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function CM(i){let t=new wM,e=TM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new Pe,a=new Pe;function o(c){let u=0,p=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,m=0,y=0,v=0,g=0,w=0,S=0,M=0,T=0,f=0,x=0,_=0,N=0,C=0;c.sort(EM);for(let k=0,H=c.length;k<H;k++){let R=c[k],B=R.color,z=R.intensity,Z=R.distance,gt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Xs?gt=R.shadow.map.texture:gt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=B.r*z,p+=B.g*z,h+=B.b*z;else if(R.isLightProbe){for(let rt=0;rt<9;rt++)n.probe[rt].addScaledVector(R.sh.coefficients[rt],z);C++}else if(R.isSunLight){let rt=t.get(R);if(rt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,I=e.get(R);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=I,n.sunShadowMap[m]=gt;let _t=O.getViewportCount();for(let xt=0;xt<_t;xt++)n.sunShadowMatrix[y+xt]=O.getMatrix(xt),n.sunShadowCascade[y+xt]=O._cascadeData[xt];y+=_t,m++}n.sun[d]=rt,d++}else if(R.isDirectionalLight){let rt=t.get(R);if(rt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,I=e.get(R);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,n.directionalShadow[v]=I,n.directionalShadowMap[v]=gt,n.directionalShadowMatrix[v]=R.shadow.matrix,T++}n.directional[v]=rt,v++}else if(R.isSpotLight){let rt=t.get(R);rt.position.setFromMatrixPosition(R.matrixWorld),rt.color.copy(B).multiplyScalar(z),rt.distance=Z,rt.coneCos=Math.cos(R.angle),rt.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),rt.decay=R.decay,n.spot[w]=rt;let O=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,O.updateMatrices(R),R.castShadow&&N++),n.spotLightMatrix[w]=O.matrix,R.castShadow){let I=e.get(R);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,n.spotShadow[w]=I,n.spotShadowMap[w]=gt,x++}w++}else if(R.isRectAreaLight){let rt=t.get(R);rt.color.copy(B).multiplyScalar(z),rt.halfWidth.set(R.width*.5,0,0),rt.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=rt,S++}else if(R.isPointLight){let rt=t.get(R);if(rt.color.copy(R.color).multiplyScalar(R.intensity),rt.distance=R.distance,rt.decay=R.decay,R.castShadow){let O=R.shadow,I=e.get(R);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,I.shadowCameraNear=O.camera.near,I.shadowCameraFar=O.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=gt,n.pointShadowMatrix[g]=R.shadow.matrix,f++}n.point[g]=rt,g++}else if(R.isHemisphereLight){let rt=t.get(R);rt.skyColor.copy(R.color).multiplyScalar(z),rt.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[M]=rt,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let L=n.hash;(L.sunLength!==d||L.directionalLength!==v||L.pointLength!==g||L.spotLength!==w||L.rectAreaLength!==S||L.hemiLength!==M||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==f||L.numSpotShadows!==x||L.numSpotMaps!==_||L.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=v,n.spot.length=w,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=f,n.pointShadowMap.length=f,n.pointShadowMatrix.length=f,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-N,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,L.sunLength=d,L.directionalLength=v,L.pointLength=g,L.spotLength=w,L.rectAreaLength=S,L.hemiLength=M,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=f,L.numSpotShadows=x,L.numSpotMaps=_,L.numLightProbes=C,n.version=AM++)}function l(c,u){let p=0,h=0,d=0,m=0,y=0,v=0,g=u.matrixWorldInverse;for(let w=0,S=c.length;w<S;w++){let M=c[w];if(M.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=n.hemi[v];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function E0(i){let t=new CM(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function RM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new E0(i),t.set(s,[o])):r>=a.length?(o=new E0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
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
}`,LM=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],DM=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],C0=new Pe,Do=new K,Pf=new K;function NM(i,t,e){let n=new es,s=new ne,r=new ne,a=new sn,o=new dc,l=new pc,c={},u=e.maxTextureSize,p={[Gn]:Jn,[Jn]:Gn,[qe]:qe},h=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:PM,fragmentShader:IM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new pn;m.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new he(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let g=this.type;this.render=function(f,x,_){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||f.length===0)return;this.type===Sp&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(_s),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let H=g!==this.type;H&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=f.length;R<B;R++){let z=f[R],Z=z.shadow;if(Z===void 0){Ce("WebGLShadowMap:",z,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let gt=Z.getFrameExtents();s.multiply(gt),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/gt.x),s.x=r.x*gt.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/gt.y),s.y=r.y*gt.y,Z.mapSize.y=r.y));let rt=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=rt,Z.map===null||H===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===sa){if(z.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new $n(s.x,s.y,{format:Xs,type:Ai,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),Z.map.texture.name=z.name+".shadowMap",Z.map.depthTexture=new ys(s.x,s.y,Fi),Z.map.depthTexture.name=z.name+".shadowMapDepth",Z.map.depthTexture.format=vs,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Kn,Z.map.depthTexture.magFilter=Kn}else z.isPointLight?(Z.map=new Uo(s.x),Z.map.depthTexture=new no(s.x,Ki)):(Z.map=new $n(s.x,s.y),Z.map.depthTexture=new ys(s.x,s.y,Ki)),Z.map.depthTexture.name=z.name+".shadowMap",Z.map.depthTexture.format=vs,this.type===bo?(Z.map.depthTexture.compareFunction=rt?hf:uf,Z.map.depthTexture.minFilter=Ln,Z.map.depthTexture.magFilter=Ln):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Kn,Z.map.depthTexture.magFilter=Kn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let O=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();z.isPointLight!==!0&&Z.updateMatrices(z,_);let I=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:_.layers;for(let _t=0;_t<O;_t++){let xt=Z.getCamera(_t);if(z.isPointLight){let j=Z.camera,st=Z.matrix,ft=z.distance||j.far;ft!==j.far&&(j.far=ft,j.updateProjectionMatrix()),Do.setFromMatrixPosition(z.matrixWorld),j.position.copy(Do),Pf.copy(j.position),Pf.add(LM[_t]),j.up.copy(DM[_t]),j.lookAt(Pf),j.updateMatrixWorld(),st.makeTranslation(-Do.x,-Do.y,-Do.z),C0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(C0,j.coordinateSystem,j.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(Z.map),i.clear());let j=Z.getViewport(_t);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(a)}n=Z.getFrustum(_t),M(x,_,xt,z,I,this.type)}Z.isPointLightShadow!==!0&&this.type===sa&&w(Z,_),Z.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(N,C,L)};function w(f,x){let _=t.update(y);h.defines.VSM_SAMPLES!==f.blurSamples&&(h.defines.VSM_SAMPLES=f.blurSamples,d.defines.VSM_SAMPLES=f.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),f.mapPass===null?f.mapPass=new $n(s.x,s.y,{format:Xs,type:Ai}):(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)&&f.mapPass.setSize(f.map.width,f.map.height),h.uniforms.shadow_pass.value=f.map.depthTexture,h.uniforms.resolution.value.set(f.map.width,f.map.height),h.uniforms.radius.value=f.radius,i.setRenderTarget(f.mapPass),i.clear(),i.renderBufferDirect(x,null,_,h,y,null),d.uniforms.shadow_pass.value=f.mapPass.texture,d.uniforms.resolution.value.set(f.map.width,f.map.height),d.uniforms.radius.value=f.radius,i.setRenderTarget(f.map),i.clear(),i.renderBufferDirect(x,null,_,d,y,null)}function S(f,x,_,N){let C=null,L=_.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(L!==void 0)C=L;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=C.uuid,H=x.uuid,R=c[k];R===void 0&&(R={},c[k]=R);let B=R[H];B===void 0&&(B=C.clone(),R[H]=B,x.addEventListener("dispose",T)),C=B}if(C.visible=x.visible,C.wireframe=x.wireframe,N===sa?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:p[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=_}return C}function M(f,x,_,N,C,L){if(f.visible===!1)return;if(f.layers.test(C)&&(f.isMesh||f.isLine||f.isPoints)&&(f.castShadow||f.receiveShadow&&L===sa)&&(!f.frustumCulled||f.intersectsFrustum(n))){f.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,f.matrixWorld);let R=t.update(f),B=f.material;if(Array.isArray(B)){let z=R.groups;for(let Z=0,gt=z.length;Z<gt;Z++){let rt=z[Z],O=B[rt.materialIndex];if(O&&O.visible){let I=S(f,O,N,L);f.onBeforeShadow(i,f,x,_,R,I,rt),i.renderBufferDirect(_,null,R,I,f,rt),f.onAfterShadow(i,f,x,_,R,I,rt)}}}else if(B.visible){let z=S(f,B,N,L);f.onBeforeShadow(i,f,x,_,R,z,null),i.renderBufferDirect(_,null,R,z,f,null),f.onAfterShadow(i,f,x,_,R,z,null)}}let H=f.children;for(let R=0,B=H.length;R<B;R++)M(H[R],x,_,N,C,L)}function T(f){f.target.removeEventListener("dispose",T);for(let _ in c){let N=c[_],C=f.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function UM(i,t){function e(){let W=!1,It=new sn,V=null,P=new sn(0,0,0,0);return{setMask:function(U){V!==U&&!W&&(i.colorMask(U,U,U,U),V=U)},setLocked:function(U){W=U},setClear:function(U,X,dt,$,it){it===!0&&(U*=$,X*=$,dt*=$),It.set(U,X,dt,$),P.equals(It)===!1&&(i.clearColor(U,X,dt,$),P.copy(It))},reset:function(){W=!1,V=null,P.set(-1,0,0,0)}}}function n(){let W=!1,It=!1,V=null,P=null,U=null;return{setReversed:function(X){if(It!==X){let dt=t.get("EXT_clip_control");X?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),It=X;let $=U;U=null,this.setClear($)}},getReversed:function(){return It},setTest:function(X){X?q(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(X){V!==X&&!W&&(i.depthMask(X),V=X)},setFunc:function(X){if(It&&(X=jp[X]),P!==X){switch(X){case Yl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case $l:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}P=X}},setLocked:function(X){W=X},setClear:function(X){U!==X&&(U=X,It&&(X=1-X),i.clearDepth(X))},reset:function(){W=!1,V=null,P=null,U=null,It=!1}}}function s(){let W=!1,It=null,V=null,P=null,U=null,X=null,dt=null,$=null,it=null;return{setTest:function(mt){W||(mt?q(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(mt){It!==mt&&!W&&(i.stencilMask(mt),It=mt)},setFunc:function(mt,Dt,pt){(V!==mt||P!==Dt||U!==pt)&&(i.stencilFunc(mt,Dt,pt),V=mt,P=Dt,U=pt)},setOp:function(mt,Dt,pt){(X!==mt||dt!==Dt||$!==pt)&&(i.stencilOp(mt,Dt,pt),X=mt,dt=Dt,$=pt)},setLocked:function(mt){W=mt},setClear:function(mt){it!==mt&&(i.clearStencil(mt),it=mt)},reset:function(){W=!1,It=null,V=null,P=null,U=null,X=null,dt=null,$=null,it=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},p={},h={},d=new WeakMap,m=[],y=null,v=!1,g=null,w=null,S=null,M=null,T=null,f=null,x=null,_=new Kt(0,0,0),N=0,C=!1,L=null,k=null,H=null,R=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,gt=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Z=gt>=1):rt.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Z=gt>=2);let O=null,I={},_t=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),j=new sn().fromArray(_t),st=new sn().fromArray(xt);function ft(W,It,V,P){let U=new Uint8Array(4),X=i.createTexture();i.bindTexture(W,X),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<V;dt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,P,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(It+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return X}let Lt={};Lt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(Gr),ce(!1),jt(Xh),q(i.CULL_FACE),Gt(_s);function q(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function Ht(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function re(W,It){return h[W]!==It?(i.bindFramebuffer(W,It),h[W]=It,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=It),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=It),!0):!1}function zt(W,It){let V=m,P=!1;if(W){V=d.get(It),V===void 0&&(V=[],d.set(It,V));let U=W.textures;if(V.length!==U.length||V[0]!==i.COLOR_ATTACHMENT0){for(let X=0,dt=U.length;X<dt;X++)V[X]=i.COLOR_ATTACHMENT0+X;V.length=U.length,P=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,P=!0);P&&i.drawBuffers(V)}function Jt(W){return y!==W?(i.useProgram(W),y=W,!0):!1}let Wt={[ns]:i.FUNC_ADD,[wp]:i.FUNC_SUBTRACT,[Tp]:i.FUNC_REVERSE_SUBTRACT};Wt[Ap]=i.MIN,Wt[Ep]=i.MAX;let Ut={[Cc]:i.ZERO,[So]:i.ONE,[Cp]:i.SRC_COLOR,[wo]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Pp]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[Kh]:i.ONE_MINUS_SRC_ALPHA,[Zh]:i.ONE_MINUS_DST_COLOR,[Ip]:i.ONE_MINUS_DST_ALPHA,[Np]:i.CONSTANT_COLOR,[Up]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[Op]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(W,It,V,P,U,X,dt,$,it,mt){if(W===_s){v===!0&&(Ht(i.BLEND),v=!1);return}if(v===!1&&(q(i.BLEND),v=!0),W!==Ec){if(W!==g||mt!==C){if((w!==ns||T!==ns)&&(i.blendEquation(i.FUNC_ADD),w=ns,T=ns),mt)switch(W){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",W);break}else switch(W){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yh:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",W);break}S=null,M=null,f=null,x=null,_.set(0,0,0),N=0,g=W,C=mt}return}U=U||It,X=X||V,dt=dt||P,(It!==w||U!==T)&&(i.blendEquationSeparate(Wt[It],Wt[U]),w=It,T=U),(V!==S||P!==M||X!==f||dt!==x)&&(i.blendFuncSeparate(Ut[V],Ut[P],Ut[X],Ut[dt]),S=V,M=P,f=X,x=dt),($.equals(_)===!1||it!==N)&&(i.blendColor($.r,$.g,$.b,it),_.copy($),N=it),g=W,C=!1}function oe(W,It){W.side===qe?Ht(i.CULL_FACE):q(i.CULL_FACE);let V=W.side===Jn;It&&(V=!V),ce(V),W.blending===ra&&W.transparent===!1?Gt(_s):Gt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let P=W.stencilWrite;o.setTest(P),P&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),$t(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(W){L!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),L=W)}function jt(W){W!==Mp?(q(i.CULL_FACE),W!==k&&(W===Xh?i.cullFace(i.BACK):W===bp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),k=W}function ee(W){W!==H&&(Z&&i.lineWidth(W),H=W)}function $t(W,It,V){W?(q(i.POLYGON_OFFSET_FILL),(R!==It||B!==V)&&(R=It,B=V,a.getReversed()&&(It=-It,V=-V),i.polygonOffset(It,V))):Ht(i.POLYGON_OFFSET_FILL)}function me(W){W?q(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function ie(W){W===void 0&&(W=i.TEXTURE0+z-1),O!==W&&(i.activeTexture(W),O=W)}function _e(W,It,V){V===void 0&&(O===null?V=i.TEXTURE0+z-1:V=O);let P=I[V];P===void 0&&(P={type:void 0,texture:void 0},I[V]=P),(P.type!==W||P.texture!==It)&&(O!==V&&(i.activeTexture(V),O=V),i.bindTexture(W,It||Lt[W]),P.type=W,P.texture=It)}function J(){let W=I[O];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function fe(){try{i.texSubImage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function Qt(){try{i.texStorage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function D(){try{i.texStorage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function b(){try{i.texImage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function G(){try{i.texImage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function ct(W){return p[W]!==void 0?p[W]:i.getParameter(W)}function Q(W,It){p[W]!==It&&(i.pixelStorei(W,It),p[W]=It)}function Pt(W){j.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),j.copy(W))}function Ot(W){st.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),st.copy(W))}function Mt(W,It){let V=c.get(It);V===void 0&&(V=new WeakMap,c.set(It,V));let P=V.get(W);P===void 0&&(P=i.getUniformBlockIndex(It,W.name),i.uniformBlockBinding(It,P,P),V.set(W,P))}function Rt(W,It,V){let U=c.get(It).get(W);l[U]!==V&&(i.bindBufferBase(i.UNIFORM_BUFFER,U,V),l[U]=V)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},O=null,I={},h={},l={},d=new WeakMap,m=[],y=null,v=!1,g=null,w=null,S=null,M=null,T=null,f=null,x=null,_=new Kt(0,0,0),N=0,C=!1,L=null,k=null,H=null,R=null,B=null,j.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:Ht,bindFramebuffer:re,drawBuffers:zt,useProgram:Jt,setBlending:Gt,setMaterial:oe,setFlipSided:ce,setCullFace:jt,setLineWidth:ee,setPolygonOffset:$t,setScissorTest:me,activeTexture:ie,bindTexture:_e,unbindTexture:J,compressedTexImage2D:Me,compressedTexImage3D:ge,texImage2D:b,texImage3D:G,pixelStorei:Q,getParameter:ct,updateUBOMapping:Mt,uniformBlockBinding:Rt,texStorage2D:Qt,texStorage3D:D,texSubImage2D:fe,texSubImage3D:Vt,compressedTexSubImage2D:St,compressedTexSubImage3D:Xt,scissor:Pt,viewport:Ot,reset:Ft}}function FM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,p=new Set,h,d=new WeakMap,m=new Set,y=new FinalizationRegistry(D=>m.delete(D)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,b){return v?new OffscreenCanvas(D,b):Ka("canvas")}function w(D,b,G){let ct=1,Q=Qt(D);if((Q.width>G||Q.height>G)&&(ct=G/Math.max(Q.width,Q.height)),ct<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Pt=Math.floor(ct*Q.width),Ot=Math.floor(ct*Q.height);h===void 0&&(h=g(Pt,Ot));let Mt=b?g(Pt,Ot):h;return Mt.width=Pt,Mt.height=Ot,Mt.getContext("2d").drawImage(D,0,0,Pt,Ot),Ce("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Pt+"x"+Ot+")."),Mt}else return"data"in D&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function S(D){return D.generateMipmaps}function M(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function f(D,b,G,ct,Q,Pt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ot;ct&&(Ot=t.get("EXT_texture_norm16"),Ot||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=b;if(b===i.RED&&(G===i.FLOAT&&(Mt=i.R32F),G===i.HALF_FLOAT&&(Mt=i.R16F),G===i.UNSIGNED_BYTE&&(Mt=i.R8),G===i.UNSIGNED_SHORT&&Ot&&(Mt=Ot.R16_EXT),G===i.SHORT&&Ot&&(Mt=Ot.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Mt=i.R8UI),G===i.UNSIGNED_SHORT&&(Mt=i.R16UI),G===i.UNSIGNED_INT&&(Mt=i.R32UI),G===i.BYTE&&(Mt=i.R8I),G===i.SHORT&&(Mt=i.R16I),G===i.INT&&(Mt=i.R32I)),b===i.RG&&(G===i.FLOAT&&(Mt=i.RG32F),G===i.HALF_FLOAT&&(Mt=i.RG16F),G===i.UNSIGNED_BYTE&&(Mt=i.RG8),G===i.UNSIGNED_SHORT&&Ot&&(Mt=Ot.RG16_EXT),G===i.SHORT&&Ot&&(Mt=Ot.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),G===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),G===i.UNSIGNED_INT&&(Mt=i.RG32UI),G===i.BYTE&&(Mt=i.RG8I),G===i.SHORT&&(Mt=i.RG16I),G===i.INT&&(Mt=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),G===i.UNSIGNED_INT&&(Mt=i.RGB32UI),G===i.BYTE&&(Mt=i.RGB8I),G===i.SHORT&&(Mt=i.RGB16I),G===i.INT&&(Mt=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),G===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),G===i.BYTE&&(Mt=i.RGBA8I),G===i.SHORT&&(Mt=i.RGBA16I),G===i.INT&&(Mt=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&Ot&&(Mt=Ot.RGB16_EXT),G===i.SHORT&&Ot&&(Mt=Ot.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),b===i.RGBA){let Rt=Pt?qa:Ze.getTransfer(Q);G===i.FLOAT&&(Mt=i.RGBA32F),G===i.HALF_FLOAT&&(Mt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Mt=Rt===ln?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Ot&&(Mt=Ot.RGBA16_EXT),G===i.SHORT&&Ot&&(Mt=Ot.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function x(D,b){let G;return D?b===null||b===Ki||b===pr?G=i.DEPTH24_STENCIL8:b===Fi?G=i.DEPTH32F_STENCIL8:b===oa&&(G=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ki||b===pr?G=i.DEPTH_COMPONENT24:b===Fi?G=i.DEPTH_COMPONENT32F:b===oa&&(G=i.DEPTH_COMPONENT16),G}function _(D,b){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Kn&&D.minFilter!==Ln?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function N(D){let b=new WeakRef(D);n.get(D).__ref=b,m.add(b),y.register(D,b,b)}function C(D){let b=n.get(D).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function L(D){H(D.target)}function k(D){R(D.target)}function H(D){D.removeEventListener("dispose",L),C(D),z(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&p.delete(D)}function R(D){D.removeEventListener("dispose",k),C(D),gt(D)}function B(){for(let D of m){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):H(b))}m.clear(),p.clear()}function z(D){let b=n.get(D);if(b.__webglInit===void 0)return;let G=D.source,ct=d.get(G);if(ct){let Q=ct[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&Z(D),Object.keys(ct).length===0&&d.delete(G)}n.remove(D)}function Z(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let G=D.source,ct=d.get(G);delete ct[b.__cacheKey],a.memory.textures--}function gt(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=D.depthTexture;if(G&&G.renderTarget===D&&H(G),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let Pt=0;Pt<b.__webglFramebuffer[Q].length;Pt++)i.deleteFramebuffer(b.__webglFramebuffer[Q][Pt]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ct=D.textures;for(let Q=0,Pt=ct.length;Q<Pt;Q++){let Ot=n.get(ct[Q]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),a.memory.textures--),n.remove(ct[Q])}n.remove(D)}let rt=0;function O(){rt=0}function I(){return rt}function _t(D){rt=D}function xt(){let D=rt;return D>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),rt+=1,D}function j(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function st(D,b){let G=n.get(D);if(D.isVideoTexture&&St(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let ct=D.image;if(ct===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(G,D,b);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function ft(D,b){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){oe(G,D,b);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function Lt(D,b){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){oe(G,D,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function q(D,b){let G=n.get(D);if(D.version>0&&G.__version!==D.version){ce(G,D,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let Ht={[Pi]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Ql]:i.MIRRORED_REPEAT},re={[Kn]:i.NEAREST,[kp]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Lc]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},zt={[Wp]:i.NEVER,[ff]:i.ALWAYS,[Xp]:i.LESS,[uf]:i.LEQUAL,[Yp]:i.EQUAL,[hf]:i.GEQUAL,[qp]:i.GREATER,[Kp]:i.NOTEQUAL};function Jt(D,b){if(b.type===Fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ln||b.magFilter===Lc||b.magFilter===Ao||b.magFilter===Ms||b.minFilter===Ln||b.minFilter===Lc||b.minFilter===Ao||b.minFilter===Ms)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Ht[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ht[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ht[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,re[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,zt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kn||b.minFilter!==Ao&&b.minFilter!==Ms||b.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Wt(D,b){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",L),N(b));let ct=b.source,Q=d.get(ct);Q===void 0&&(Q={},d.set(ct,Q));let Pt=j(b);if(Pt!==D.__cacheKey){Q[Pt]===void 0&&(Q[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[Pt].usedTimes++;let Ot=Q[D.__cacheKey];Ot!==void 0&&(Q[D.__cacheKey].usedTimes--,Ot.usedTimes===0&&Z(b)),D.__cacheKey=Pt,D.__webglTexture=Q[Pt].texture}return G}function Ut(D,b,G){return Math.floor(Math.floor(D/G)/b)}function Gt(D,b,G,ct){let Pt=D.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,ct,b.data);else{Pt.sort((W,It)=>W.start-It.start);let Ot=0;for(let W=1;W<Pt.length;W++){let It=Pt[Ot],V=Pt[W],P=It.start+It.count,U=Ut(V.start,b.width,4),X=Ut(It.start,b.width,4);V.start<=P+1&&U===X&&Ut(V.start+V.count-1,b.width,4)===U?It.count=Math.max(It.count,V.start+V.count-It.start):(++Ot,Pt[Ot]=V)}Pt.length=Ot+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),Rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let W=0,It=Pt.length;W<It;W++){let V=Pt[W],P=Math.floor(V.start/4),U=Math.ceil(V.count/4),X=P%b.width,dt=Math.floor(P/b.width),$=U,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,X,dt,$,it,G,ct,b.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function oe(D,b,G){let ct=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ct=i.TEXTURE_3D);let Q=Wt(D,b),Pt=b.source;e.bindTexture(ct,D.__webglTexture,i.TEXTURE0+G);let Ot=n.get(Pt);if(Pt.version!==Ot.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let it=Ze.getPrimaries(Ze.workingColorSpace),mt=b.colorSpace===Ss?null:Ze.getPrimaries(b.colorSpace),Dt=b.colorSpace===Ss||it===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Rt=w(b.image,!1,s.maxTextureSize);Rt=Xt(b,Rt);let Ft=r.convert(b.format,b.colorSpace),W=r.convert(b.type),It=f(b.internalFormat,Ft,W,b.normalized,b.colorSpace,b.isVideoTexture);Jt(ct,b);let V,P=b.mipmaps,U=b.isVideoTexture!==!0,X=Ot.__version===void 0||Q===!0,dt=Pt.dataReady,$=_(b,Rt);if(b.isDepthTexture)It=x(b.format===bs,b.type),X&&(U?e.texStorage2D(i.TEXTURE_2D,1,It,Rt.width,Rt.height):e.texImage2D(i.TEXTURE_2D,0,It,Rt.width,Rt.height,0,Ft,W,null));else if(b.isDataTexture)if(P.length>0){U&&X&&e.texStorage2D(i.TEXTURE_2D,$,It,P[0].width,P[0].height);for(let it=0,mt=P.length;it<mt;it++)V=P[it],U?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,V.width,V.height,Ft,W,V.data):e.texImage2D(i.TEXTURE_2D,it,It,V.width,V.height,0,Ft,W,V.data);b.generateMipmaps=!1}else U?(X&&e.texStorage2D(i.TEXTURE_2D,$,It,Rt.width,Rt.height),dt&&Gt(b,Rt,Ft,W)):e.texImage2D(i.TEXTURE_2D,0,It,Rt.width,Rt.height,0,Ft,W,Rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,It,P[0].width,P[0].height,Rt.depth);for(let it=0,mt=P.length;it<mt;it++)if(V=P[it],b.format!==Zi)if(Ft!==null)if(U){if(dt)if(b.layerUpdates.size>0){let Dt=Sf(V.width,V.height,b.format,b.type);for(let pt of b.layerUpdates){let et=V.data.subarray(pt*Dt/V.data.BYTES_PER_ELEMENT,(pt+1)*Dt/V.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,pt,V.width,V.height,1,Ft,et)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,V.width,V.height,Rt.depth,Ft,V.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,It,V.width,V.height,Rt.depth,0,V.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,V.width,V.height,Rt.depth,Ft,W,V.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,It,V.width,V.height,Rt.depth,0,Ft,W,V.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{U&&X&&e.texStorage2D(i.TEXTURE_2D,$,It,P[0].width,P[0].height);for(let it=0,mt=P.length;it<mt;it++)V=P[it],b.format!==Zi?Ft!==null?U?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,V.width,V.height,Ft,V.data):e.compressedTexImage2D(i.TEXTURE_2D,it,It,V.width,V.height,0,V.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,V.width,V.height,Ft,W,V.data):e.texImage2D(i.TEXTURE_2D,it,It,V.width,V.height,0,Ft,W,V.data)}else if(b.isDataArrayTexture)if(U){if(X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,It,Rt.width,Rt.height,Rt.depth),dt)if(b.layerUpdates.size>0){let it=Sf(Rt.width,Rt.height,b.format,b.type);for(let mt of b.layerUpdates){let Dt=Rt.data.subarray(mt*it/Rt.data.BYTES_PER_ELEMENT,(mt+1)*it/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,Rt.width,Rt.height,1,Ft,W,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ft,W,Rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,Rt.width,Rt.height,Rt.depth,0,Ft,W,Rt.data);else if(b.isData3DTexture)U?(X&&e.texStorage3D(i.TEXTURE_3D,$,It,Rt.width,Rt.height,Rt.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ft,W,Rt.data)):e.texImage3D(i.TEXTURE_3D,0,It,Rt.width,Rt.height,Rt.depth,0,Ft,W,Rt.data);else if(b.isFramebufferTexture){if(X)if(U)e.texStorage2D(i.TEXTURE_2D,$,It,Rt.width,Rt.height);else{let it=Rt.width,mt=Rt.height;for(let Dt=0;Dt<$;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,It,it,mt,0,Ft,W,null),it>>=1,mt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),Rt.parentNode!==it){it.appendChild(Rt),p.add(b),it.onpaint=mt=>{let Dt=mt.changedElements;for(let pt of p)Dt.includes(pt.image)&&(pt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Rt);else{let Dt=i.RGBA,pt=i.RGBA,et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Dt,pt,et,Rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(P.length>0){if(U&&X){let it=Qt(P[0]);e.texStorage2D(i.TEXTURE_2D,$,It,it.width,it.height)}for(let it=0,mt=P.length;it<mt;it++)V=P[it],U?dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ft,W,V):e.texImage2D(i.TEXTURE_2D,it,It,Ft,W,V);b.generateMipmaps=!1}else if(U){if(X){let it=Qt(Rt);e.texStorage2D(i.TEXTURE_2D,$,It,it.width,it.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,W,Rt)}else e.texImage2D(i.TEXTURE_2D,0,It,Ft,W,Rt);S(b)&&b.mipmapsAutoUpdate===!0&&M(ct),Ot.__version=Pt.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function ce(D,b,G){if(b.image.length!==6)return;let ct=Wt(D,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);let Pt=n.get(Q);if(Q.version!==Pt.__version||ct===!0){e.activeTexture(i.TEXTURE0+G);let Ot=Ze.getPrimaries(Ze.workingColorSpace),Mt=b.colorSpace===Ss?null:Ze.getPrimaries(b.colorSpace),Rt=b.colorSpace===Ss||Ot===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Ft=b.isCompressedTexture||b.image[0].isCompressedTexture,W=b.image[0]&&b.image[0].isDataTexture,It=[];for(let pt=0;pt<6;pt++)!Ft&&!W?It[pt]=w(b.image[pt],!0,s.maxCubemapSize):It[pt]=W?b.image[pt].image:b.image[pt],It[pt]=Xt(b,It[pt]);let V=It[0],P=r.convert(b.format,b.colorSpace),U=r.convert(b.type),X=f(b.internalFormat,P,U,b.normalized,b.colorSpace),dt=b.isVideoTexture!==!0,$=Pt.__version===void 0||ct===!0,it=Q.dataReady,mt=_(b,V);Jt(i.TEXTURE_CUBE_MAP,b);let Dt;if(b.isDepthTexture){if(X=x(b.format===bs,b.type),$)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,V.width,V.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,X,V.width,V.height,0,P,U,null)}else if(Ft){dt&&$&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,X,V.width,V.height);for(let pt=0;pt<6;pt++){Dt=It[pt].mipmaps;for(let et=0;et<Dt.length;et++){let yt=Dt[et];b.format!==Zi?P!==null?dt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et,0,0,yt.width,yt.height,P,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et,X,yt.width,yt.height,0,yt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et,0,0,yt.width,yt.height,P,U,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et,X,yt.width,yt.height,0,P,U,yt.data)}}}else{if(Dt=b.mipmaps,dt&&$){Dt.length>0&&mt++;let pt=Qt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,X,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(W){dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,It[pt].width,It[pt].height,P,U,It[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,X,It[pt].width,It[pt].height,0,P,U,It[pt].data);for(let et=0;et<Dt.length;et++){let nt=Dt[et].image[pt].image;dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et+1,0,0,nt.width,nt.height,P,U,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et+1,X,nt.width,nt.height,0,P,U,nt.data)}}else{dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,P,U,It[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,X,P,U,It[pt]);for(let et=0;et<Dt.length;et++){let yt=Dt[et];dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et+1,0,0,P,U,yt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,et+1,X,P,U,yt.image[pt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Pt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function jt(D,b,G,ct,Q,Pt){let Ot=r.convert(G.format,G.colorSpace),Mt=r.convert(G.type),Rt=f(G.internalFormat,Ot,Mt,G.normalized,G.colorSpace),Ft=n.get(b),W=n.get(G);if(W.__renderTarget=b,!Ft.__hasExternalTextures){let It=Math.max(1,b.width>>Pt),V=Math.max(1,b.height>>Pt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Pt,Rt,It,V,b.depth,0,Ot,Mt,null):e.texImage2D(Q,Pt,Rt,It,V,0,Ot,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,W.__webglTexture,0,fe(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,W.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(D,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let ct=b.depthTexture,Q=ct&&ct.isDepthTexture?ct.type:null,Pt=x(b.stencilBuffer,Q),Ot=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Vt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(b),Pt,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(b),Pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,D)}else{let ct=b.textures;for(let Q=0;Q<ct.length;Q++){let Pt=ct[Q],Ot=r.convert(Pt.format,Pt.colorSpace),Mt=r.convert(Pt.type),Rt=f(Pt.internalFormat,Ot,Mt,Pt.normalized,Pt.colorSpace);Vt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(b),Rt,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(b),Rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(D,b,G){let ct=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);Q.__renderTarget=b;let Pt=ct?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||Pt.width!==b.width||Pt.height!==b.height)&&(Pt.width=b.width,Pt.height=b.height,b.depthTexture.needsUpdate=!0),ct?q(b.depthTexture,0):st(b.depthTexture,0);let Ot=Q.__webglTexture,Mt=fe(b),Rt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Ft=b.depthTexture.format===bs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===vs)Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,Rt,Ot,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,Rt,Ot,0);else if(b.depthTexture.format===bs)Vt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,Rt,Ot,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,Rt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(D){let b=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let ct=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ct){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ct.removeEventListener("dispose",Q)};ct.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=ct}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ct=0;ct<6;ct++)$t(b.__webglFramebuffer[ct],D,ct);else D.texture.mipmaps.length>0?$t(b.__webglFramebuffer[0],D,0):$t(b.__webglFramebuffer,D,0);else if(G){b.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ct]),b.__webglDepthbuffer[ct]===void 0)b.__webglDepthbuffer[ct]=i.createRenderbuffer(),ee(b.__webglDepthbuffer[ct],D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=b.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ee(b.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(D,b,G){let ct=n.get(D);b!==void 0&&jt(ct.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&me(D)}function _e(D){let b=D.texture,G=n.get(D),ct=n.get(b);D.addEventListener("dispose",k),N(D);let Q=D.textures,Pt=D.isWebGLCubeRenderTarget===!0,Ot=Q.length>1;if(Ot||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=b.version,a.memory.textures++),Pt){G.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(b.mipmaps.length>0){G.__webglFramebuffer[Mt]=[];for(let Rt=0;Rt<b.mipmaps.length;Rt++)G.__webglFramebuffer[Mt][Rt]=i.createFramebuffer()}else G.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)G.__webglFramebuffer[Mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let Mt=0,Rt=Q.length;Mt<Rt;Mt++){let Ft=n.get(Q[Mt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Vt(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Mt=0;Mt<Q.length;Mt++){let Rt=Q[Mt];G.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Mt]);let Ft=r.convert(Rt.format,Rt.colorSpace),W=r.convert(Rt.type),It=f(Rt.internalFormat,Ft,W,Rt.normalized,Rt.colorSpace,D.isXRRenderTarget===!0),V=fe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,It,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,b);for(let Mt=0;Mt<6;Mt++)if(b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)jt(G.__webglFramebuffer[Mt][Rt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt);else jt(G.__webglFramebuffer[Mt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let Mt=0,Rt=Q.length;Mt<Rt;Mt++){let Ft=Q[Mt],W=n.get(Ft),It=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(It=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,W.__webglTexture),Jt(It,Ft),jt(G.__webglFramebuffer,D,Ft,i.COLOR_ATTACHMENT0+Mt,It,0),S(Ft)&&M(It)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Mt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ct.__webglTexture),Jt(Mt,b),b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)jt(G.__webglFramebuffer[Rt],D,b,i.COLOR_ATTACHMENT0,Mt,Rt);else jt(G.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,Mt,0);S(b)?M(Mt):b.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&me(D)}function J(D){let b=D.textures;for(let G=0,ct=b.length;G<ct;G++){let Q=b[G];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let Pt=T(D),Ot=n.get(Q).__webglTexture;e.bindTexture(Pt,Ot),M(Pt),e.unbindTexture()}}}let Me=[];function ge(D){if(D.samples>0){if(Vt(D)===!1){let b=D.textures,G=D.width,ct=D.height,Q=i.COLOR_BUFFER_BIT,Pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(D),Mt=b.length>1;if(Mt)for(let Ft=0;Ft<b.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ft]);let W=n.get(b[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,G,ct,0,0,G,ct,Q,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+Ft),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Me.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Ft=0;Ft<b.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ft]);let W=n.get(b[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,W,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function fe(D){return Math.min(s.maxSamples,D.samples)}function Vt(D){let b=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(D){let b=a.render.frame;u.get(D)!==b&&(u.set(D,b),D.update())}function Xt(D,b){let G=D.colorSpace,ct=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Ya&&G!==Ss&&(Ze.getTransfer(G)===ln?(ct!==Zi||Q!==ri)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",G)),b}function Qt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=O,this.getTextureUnits=I,this.setTextureUnits=_t,this.setTexture2D=st,this.setTexture2DArray=ft,this.setTexture3D=Lt,this.setTextureCube=q,this.rebindTextures=ie,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=Vt,this.dispose=B}function OM(i,t){function e(n,s=Ss){let r,a=Ze.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sf)return i.BYTE;if(n===rf)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===lf)return i.ALPHA;if(n===cf)return i.RGB;if(n===Zi)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Eo||n===Co||n===Ro||n===Po)if(a===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Hc||n===Gc||n===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===Yc||n===qc||n===Kc||n===Io||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===Xc)return a===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qc)return r.COMPRESSED_R11_EAC;if(n===Kc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$c||n===Jc||n===jc||n===Qc||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===lu||n===cu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===su)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ru)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===au)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ou)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cu)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uu||n===hu||n===fu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uu)return a===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===pu||n===Lo||n===mu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===du)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:BM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,d=null,m=null,y=typeof XRWebGLBinding<"u",v=new Of,g={},w=e.getContextAttributes(),S=null,M=null,T=[],f=[],x=new ne,_=null,N=null,C=new Hn;C.viewport=new sn;let L=new Hn;L.viewport=new sn;let k=[C,L],H=new Tc,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=T[j];return st===void 0&&(st=new Kr,T[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=T[j];return st===void 0&&(st=new Kr,T[j]=st),st.getGripSpace()},this.getHand=function(j){let st=T[j];return st===void 0&&(st=new Kr,T[j]=st),st.getHandSpace()};function z(j){let st=f.indexOf(j.inputSource);if(st===-1)return;let ft=T[st];ft!==void 0&&(ft.update(j.inputSource,j.frame,c||a),ft.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",gt);for(let j=0;j<T.length;j++){let st=f[j];st!==null&&(f[j]=null,T[j].disconnect(st))}R=null,B=null,v.reset();for(let j in g)delete g[j];if(t.setRenderTarget(S),d=null,h=null,p=null,s=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",gt),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Lt=null,q=null;w.depth&&(q=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=w.stencil?bs:vs,Lt=w.stencil?pr:Ki);let Ht={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new $n(h.textureWidth,h.textureHeight,{format:Zi,type:ri,depthTexture:new ys(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ft={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new $n(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function gt(j){for(let st=0;st<j.removed.length;st++){let ft=j.removed[st],Lt=f.indexOf(ft);Lt>=0&&(f[Lt]=null,T[Lt].disconnect(ft))}for(let st=0;st<j.added.length;st++){let ft=j.added[st],Lt=f.indexOf(ft);if(Lt===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=f.length){f.push(ft),Lt=Ht;break}else if(f[Ht]===null){f[Ht]=ft,Lt=Ht;break}if(Lt===-1)break}let q=T[Lt];q&&q.connect(ft)}}function rt(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,ft=j.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),H.near=L.near=C.near=st,H.far=L.far=C.far=ft,(R!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),R=H.near,B=H.far),H.layers.mask=j.layers.mask|6,C.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Lt=j.parent,q=H.cameras;rt(H,Lt);for(let Ht=0;Ht<q.length;Ht++)rt(q[Ht],Lt);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),O(j,H,Lt)};function O(j,st,ft){ft===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(ft.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Xr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(j){return g[j]};let I=null;function _t(j,st){if(u=st.getViewerPose(c||a),m=st,u!==null){let ft=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Lt=!1;ft.length!==H.cameras.length&&(H.cameras.length=0,Lt=!0);for(let zt=0;zt<ft.length;zt++){let Jt=ft[zt],Wt=null;if(d!==null)Wt=d.getViewport(Jt);else{let Gt=p.getViewSubImage(h,Jt);Wt=Gt.viewport,zt===0&&(t.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(M))}let Ut=k[zt];Ut===void 0&&(Ut=new Hn,Ut.layers.enable(zt),Ut.viewport=new sn,k[zt]=Ut),Ut.matrix.fromArray(Jt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Jt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),zt===0&&(H.matrix.copy(Ut.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Lt===!0&&H.cameras.push(Ut)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let zt=p.getDepthInformation(ft[0]);zt&&zt.isValid&&zt.texture&&v.init(zt,s.renderState)}if(q&&q.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let zt=0;zt<ft.length;zt++){let Jt=ft[zt].camera;if(Jt){let Wt=g[Jt];Wt||(Wt=new io,g[Jt]=Wt);let Ut=p.getCameraImage(Jt);Wt.sourceTexture=Ut}}}}for(let ft=0;ft<T.length;ft++){let Lt=f[ft],q=T[ft];Lt!==null&&q!==void 0&&q.update(Lt,st,c||a)}I&&I(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let xt=new R0;xt.setAnimationLoop(_t),this.setAnimationLoop=function(j){I=j},this.dispose=function(){}}},kM=new Pe,z0=new Le;z0.set(-1,0,0,0,1,0,0,0,1);function HM(i,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,_f(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,w,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),p(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),h(v,g),g.isMeshPhysicalMaterial&&d(v,g,M)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),y(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,w,S):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===Jn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===Jn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let w=t.get(g),S=w.envMap,M=w.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(z0),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,w,S){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*w,v.scale.value=S*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function p(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function h(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function d(v,g,w){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function y(v,g){let w=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function GM(i,t,e,n){let s={},r={};function a(w,S){let M=S.program;n.uniformBlockBinding(w,M,s[w.id])}function o(w,S){let M=s[w.id];M===void 0&&(m(w),M=l(w),s[w.id]=M,w.addEventListener("dispose",v));let T=S.program;n.updateUBOMapping(w,T);let f=t.render.frame;r[w.id]!==f&&(c(w),r[w.id]=f)}function l(w){let S=i.createBuffer(),M=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(w){let S=s[w.id],M=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let f=0,x=M.length;f<x;f++){let _=M[f];if(Array.isArray(_))for(let N=0,C=_.length;N<C;N++)u(_[N],f,N,T);else u(_,f,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,S,M,T){if(h(w,S,M,T)===!0){let f=w.__offset,x=w.value;if(Array.isArray(x)){let _=0;for(let N=0;N<x.length;N++){let C=x[N],L=y(C,!0);p(C,w.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,f,w.__data)}}function p(w,S,M){typeof w=="number"||typeof w=="boolean"?S[M]=w:w.isMatrix3?(S[M]=w.elements[0],S[M+1]=w.elements[1],S[M+2]=w.elements[2],S[M+3]=0,S[M+4]=w.elements[3],S[M+5]=w.elements[4],S[M+6]=w.elements[5],S[M+7]=0,S[M+8]=w.elements[6],S[M+9]=w.elements[7],S[M+10]=w.elements[8],S[M+11]=0):ArrayBuffer.isView(w)?S.set(w.subarray(0,S.length-M),M):w.toArray(S,M)}function h(w,S,M,T){let f=w.value,x=S+"_"+M;if(Array.isArray(f)){T[x]===void 0&&(T[x]=[]);let _=T[x],N=!1;for(let C=0;C<f.length;C++)d(f[C],_,C)===!0&&(N=!0);return N}return d(f,T,x)}function d(w,S,M){if(S[M]===void 0)return typeof w=="number"||typeof w=="boolean"?S[M]=w:ArrayBuffer.isView(w)?S[M]=w.slice():S[M]=w.clone(),!0;{let T=S[M];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return S[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function m(w){let S=w.uniforms,M=0,T=16;for(let x=0,_=S.length;x<_;x++){let N=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,L=N.length;C<L;C++){let k=N[C],H=Array.isArray(k.value)?k.value:[k.value],R=Array.isArray(S[x])||Array.isArray(k.value),B=M;for(let Z=0,gt=H.length;Z<gt;Z++){let rt=H[Z],O=y(rt,R),I=M%T,_t=I%O.boundary,xt=I+_t;M+=_t,xt!==0&&T-xt<O.storage&&(M+=T-xt),Z===0&&(B=M),M+=O.storage}let z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new z((M-B)/Float32Array.BYTES_PER_ELEMENT),k.__offset=B}}let f=M%T;return f>0&&(M+=T-f),w.__size=M,w.__cache={},this}function y(w,S){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",w),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(w){let S=w.target;S.removeEventListener("dispose",v),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:g}}var VM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function WM(){return is===null&&(is=new lr(VM,16,16,Xs,Ai),is.name="DFG_LUT",is.minFilter=Ln,is.magFilter=Ln,is.wrapS=bi,is.wrapT=bi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var _u=class{constructor(t={}){let{canvas:e=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ri}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,v=new Set([zc,Bc,Oc]),g=new Set([ri,Ki,oa,pr,Nc,Uc]),w=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,f=null,x=[],_=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,k=null,H=null,R=null,B=null;this._outputColorSpace=Qe;let z=0,Z=0,gt=null,rt=-1,O=null,I=new sn,_t=new sn,xt=null,j=new Kt(0),st=0,ft=e.width,Lt=e.height,q=1,Ht=null,re=null,zt=new sn(0,0,ft,Lt),Jt=new sn(0,0,ft,Lt),Wt=!1,Ut=new es,Gt=new rc,oe=!1,ce=!1,jt=new Pe,ee=new K,$t=new sn,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function _e(){return gt===null?q:1}let J=n;function Me(E,Y){return e.getContext(E,Y)}let ge,fe,Vt,St,Xt,Qt,D,b,G,ct,Q,Pt,Ot,Mt,Rt,Ft,W,It,V,P,U,X,dt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),J===null){let Y="webgl2";if(J=Me(Y,E),J===null)throw Me(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$()}catch(E){throw e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Re("WebGLRenderer: "+E.message),E}function $(){ge=new e_(J),ge.init(),U=new OM(J,ge),fe=new Wy(J,ge,t,U),Vt=new UM(J,ge),fe.reversedDepthBuffer&&h&&Vt.buffers.depth.setReversed(!0),H=J.createFramebuffer(),R=J.createFramebuffer(),B=J.createFramebuffer(),St=new s_(J),Xt=new MM,Qt=new FM(J,ge,Vt,Xt,fe,U,St),D=new t_(C),b=new ax(J),X=new Gy(J,b),G=new n_(J,b,St,X),ct=new a_(J,G,b,X,St),It=new r_(J,fe,Qt),Rt=new Xy(Xt),Q=new _M(C,D,ge,fe,X,Rt),Pt=new HM(C,Xt),Ot=new SM,Mt=new RM(ge),W=new Hy(C,D,Vt,ct,m,l),Ft=new NM(C,ct,fe),dt=new GM(J,St,fe,Vt),V=new Vy(J,ge,St),P=new i_(J,ge,St),St.programs=Q.programs,C.capabilities=fe,C.extensions=ge,C.properties=Xt,C.renderLists=Ot,C.shadowMap=Ft,C.state=Vt,C.info=St}y!==ri&&(N=new l_(y,e.width,e.height,o,s,r));let it=new Bf(C,J);this.xr=it,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(ft,Lt,!1))},this.getSize=function(E){return E.set(ft,Lt)},this.setSize=function(E,Y,Ct=!0){if(it.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=E,Lt=Y,e.width=Math.floor(E*q),e.height=Math.floor(Y*q),Ct===!0&&(e.style.width=E+"px",e.style.height=Y+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(ft*q,Lt*q).floor()},this.setDrawingBufferSize=function(E,Y,Ct){ft=E,Lt=Y,q=Ct,e.width=Math.floor(E*Ct),e.height=Math.floor(Y*Ct),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(y===ri){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(zt)},this.setViewport=function(E,Y,Ct,bt){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,Y,Ct,bt),Vt.viewport(I.copy(zt).multiplyScalar(_e()).round())},this.getScissor=function(E){return E.copy(Jt)},this.setScissor=function(E,Y,Ct,bt){E.isVector4?Jt.set(E.x,E.y,E.z,E.w):Jt.set(E,Y,Ct,bt),Vt.scissor(_t.copy(Jt).multiplyScalar(_e()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){Vt.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){re=E},this.getClearColor=function(E){return E.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,Ct=!0){let bt=0;if(E){let wt=!1;if(gt!==null){let se=gt.texture.format;wt=v.has(se)}if(wt){let se=gt.texture.type,xe=g.has(se),ae=W.getClearColor(),ue=W.getClearAlpha(),be=ae.r,Ie=ae.g,Oe=ae.b;xe?(w[0]=be,w[1]=Ie,w[2]=Oe,w[3]=ue,J.clearBufferuiv(J.COLOR,0,w)):(S[0]=be,S[1]=Ie,S[2]=Oe,S[3]=ue,J.clearBufferiv(J.COLOR,0,S))}else bt|=J.COLOR_BUFFER_BIT}Y&&(bt|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ct&&(bt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),bt!==0&&J.clear(bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),W.dispose(),Ot.dispose(),Mt.dispose(),Qt.dispose(),Xt.dispose(),D.dispose(),ct.dispose(),G.dispose(),X.dispose(),dt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Et),it.removeEventListener("sessionend",vt),tt.stop()};function mt(E){E.preventDefault(),Za("WebGLRenderer: Context Lost."),L=!0}function Dt(){Za("WebGLRenderer: Context Restored."),L=!1;let E=St.autoReset,Y=Ft.enabled,Ct=Ft.autoUpdate,bt=Ft.needsUpdate,wt=Ft.type;$(),St.autoReset=E,Ft.enabled=Y,Ft.autoUpdate=Ct,Ft.needsUpdate=bt,Ft.type=wt}function pt(E){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function et(E){let Y=E.target;Y.removeEventListener("dispose",et),yt(Y)}function yt(E){nt(E),Xt.remove(E)}function nt(E){let Y=Xt.get(E).programs;Y!==void 0&&(Y.forEach(function(Ct){Q.releaseProgram(Ct)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,Ct,bt,wt,se){Y===null&&(Y=me);let xe=wt.isMesh&&wt.matrixWorld.determinantAffine()<0,ae=nn(E,Y,Ct,bt,wt);Vt.setMaterial(bt,xe);let ue=Ct.index,be=1;if(bt.wireframe===!0){if(ue=G.getWireframeAttribute(Ct),ue===void 0)return;be=2}let Ie=Ct.drawRange,Oe=Ct.attributes.position,ve=Ie.start*be,Ve=(Ie.start+Ie.count)*be;se!==null&&(ve=Math.max(ve,se.start*be),Ve=Math.min(Ve,(se.start+se.count)*be)),ue!==null?(ve=Math.max(ve,0),Ve=Math.min(Ve,ue.count)):Oe!=null&&(ve=Math.max(ve,0),Ve=Math.min(Ve,Oe.count));let Tn=Ve-ve;if(Tn<0||Tn===1/0)return;X.setup(wt,bt,ae,Ct,ue);let Ne,cn=V;if(ue!==null&&(Ne=b.get(ue),cn=P,cn.setIndex(Ne)),wt.isMesh)bt.wireframe===!0?(Vt.setLineWidth(bt.wireframeLinewidth*_e()),cn.setMode(J.LINES)):cn.setMode(J.TRIANGLES);else if(wt.isLine){let An=bt.linewidth;An===void 0&&(An=1),Vt.setLineWidth(An*_e()),wt.isLineSegments?cn.setMode(J.LINES):wt.isLineLoop?cn.setMode(J.LINE_LOOP):cn.setMode(J.LINE_STRIP)}else wt.isPoints?cn.setMode(J.POINTS):wt.isSprite&&cn.setMode(J.TRIANGLES);if(wt.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))cn.renderMultiDraw(wt._multiDrawStarts,wt._multiDrawCounts,wt._multiDrawCount);else{let An=wt._multiDrawStarts,ye=wt._multiDrawCounts,bn=wt._multiDrawCount,Je=ue?b.get(ue).bytesPerElement:1,$i=Xt.get(bt).currentProgram.getUniforms();for(let Nn=0;Nn<bn;Nn++)$i.setValue(J,"_gl_DrawID",Nn),cn.render(An[Nn]/Je,ye[Nn])}else if(wt.isInstancedMesh)cn.renderInstances(ve,Tn,wt.count);else if(Ct.isInstancedBufferGeometry){let An=Ct._maxInstanceCount!==void 0?Ct._maxInstanceCount:1/0,ye=Math.min(Ct.instanceCount,An);cn.renderInstances(ve,Tn,ye)}else cn.render(ve,Tn)};function Nt(E,Y,Ct,bt){k!==null&&E.isNodeMaterial&&k.setObject(bt,E),oe===!0&&Rt.setState(E,Ct,!1),E.transparent===!0&&E.side===qe&&E.forceSinglePass===!1?(E.side=Jn,E.needsUpdate=!0,de(E,Y,bt),E.side=Gn,E.needsUpdate=!0,de(E,Y,bt),E.side=qe):de(E,Y,bt)}this.compile=function(E,Y,Ct=null){Ct===null&&(Ct=E),k!==null&&k.renderStart(E,Y,Ct),f=Mt.get(Ct),f.init(Y),_.push(f),Ct.traverseVisible(function(wt){wt.isLight&&wt.layers.test(Y.layers)&&(f.pushLight(wt),wt.castShadow&&f.pushShadow(wt))}),E!==Ct&&E.traverseVisible(function(wt){wt.isLight&&wt.layers.test(Y.layers)&&(f.pushLight(wt),wt.castShadow&&f.pushShadow(wt))}),f.setupLights(),k!==null&&k.updateLights(f.state.lightsArray),ce=this.localClippingEnabled,oe=Rt.init(this.clippingPlanes,ce),oe===!0&&Rt.setGlobalState(this.clippingPlanes,Y),k!==null&&Ft.render(f.state.shadowsArray,Ct,Y);let bt=new Set;return E.traverse(function(wt){if(!(wt.isMesh||wt.isPoints||wt.isLine||wt.isSprite))return;let se=wt.material;if(se)if(Array.isArray(se))for(let xe=0;xe<se.length;xe++){let ae=se[xe];Nt(ae,Ct,Y,wt),bt.add(ae)}else Nt(se,Ct,Y,wt),bt.add(se)}),f=_.pop(),k!==null&&k.renderEnd(),bt},this.compileAsync=function(E,Y,Ct=null){let bt=this.compile(E,Y,Ct);return new Promise(wt=>{function se(){if(bt.forEach(function(xe){let ue=Xt.get(xe).currentProgram;(ue===void 0||ue.isReady())&&bt.delete(xe)}),bt.size===0){wt(E);return}setTimeout(se,10)}ge.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ut=null;function at(E){ut&&ut(E)}function Et(){tt.stop()}function vt(){tt.start()}let tt=new R0;tt.setAnimationLoop(at),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(E){ut=E,it.setAnimationLoop(E),E===null?tt.stop():tt.start()},it.addEventListener("sessionstart",Et),it.addEventListener("sessionend",vt),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(E,Y);let Ct=it.enabled===!0&&it.isPresenting===!0,bt=N!==null&&(gt===null||Ct)&&N.begin(C,gt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(Y),Y=it.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,Y,gt),f=Mt.get(E,_.length),f.init(Y),f.state.textureUnits=Qt.getTextureUnits(),_.push(f),jt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Gt.setFromArrayCamera(Y):Ut.setFromProjectionMatrix(jt,Ri,Y.reversedDepth),ce=this.localClippingEnabled,oe=Rt.init(this.clippingPlanes,ce),T=Ot.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let xe=C.xr.getDepthSensingMesh();xe!==null&&lt(xe,Y,-1/0,C.sortObjects)}lt(E,Y,0,C.sortObjects),T.finish(),k!==null&&k.updateLights(f.state.lightsArray),C.sortObjects===!0&&T.sort(Ht,re),ie=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ie&&W.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Rt.beginShadows();let wt=f.state.shadowsArray;if(Ft.render(wt,E,Y),oe===!0&&Rt.endShadows(),(bt&&N.hasRenderPass())===!1){let xe=T.opaque,ae=T.transmissive;if(f.setupLights(),Y.isArrayCamera){let ue=Y.cameras;if(ae.length>0)for(let be=0,Ie=ue.length;be<Ie;be++){let Oe=ue[be];qt(xe,ae,E,Oe)}ie&&W.render(E);for(let be=0,Ie=ue.length;be<Ie;be++){let Oe=ue[be];kt(T,E,Oe,Oe.viewport)}}else ae.length>0&&qt(xe,ae,E,Y),ie&&W.render(E),kt(T,E,Y)}gt!==null&&Z===0&&(Qt.updateMultisampleRenderTarget(gt),Qt.updateRenderTargetMipmap(gt)),bt&&N.end(C),E.isScene===!0&&E.onAfterRender(C,E,Y),X.resetDefaultState(),rt=-1,O=null,_.pop(),_.length>0?(f=_[_.length-1],Qt.setTextureUnits(f.state.textureUnits),oe===!0&&Rt.setGlobalState(C.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,k!==null&&k.renderEnd()};function lt(E,Y,Ct,bt){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)Ct=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){let xe=Y.isArrayCamera?Gt:Ut;if(!E.frustumCulled||E.intersectsFrustum(xe)){bt&&$t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(jt);let ae=ct.update(E),ue=E.material;ue.visible&&T.push(E,ae,ue,Ct,$t.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let xe=Y.isArrayCamera?Gt:Ut;if(!E.frustumCulled||E.intersectsFrustum(xe)){let ae=ct.update(E),ue=E.material;if(bt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$t.copy(E.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),$t.copy(ae.boundingSphere.center)),$t.applyMatrix4(E.matrixWorld).applyMatrix4(jt)),Array.isArray(ue)){let be=ae.groups;for(let Ie=0,Oe=be.length;Ie<Oe;Ie++){let ve=be[Ie],Ve=ue[ve.materialIndex];Ve&&Ve.visible&&T.push(E,ae,Ve,Ct,$t.z,ve,Y)}}else ue.visible&&T.push(E,ae,ue,Ct,$t.z,null,Y)}}}let se=E.children;for(let xe=0,ae=se.length;xe<ae;xe++)lt(se[xe],Y,Ct,bt)}function kt(E,Y,Ct,bt){let{opaque:wt,transmissive:se,transparent:xe}=E;f.setupLightsView(Ct),oe===!0&&Rt.setGlobalState(C.clippingPlanes,Ct),bt&&Vt.viewport(I.copy(bt)),wt.length>0&&Zt(wt,Y,Ct),se.length>0&&Zt(se,Y,Ct),xe.length>0&&Zt(xe,Y,Ct),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function qt(E,Y,Ct,bt){if((Ct.isScene===!0?Ct.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[bt.id]===void 0){let ve=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");f.state.transmissionRenderTarget[bt.id]=new $n(1,1,{generateMipmaps:!0,type:ve?Ai:ri,minFilter:Ms,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let se=f.state.transmissionRenderTarget[bt.id],xe=bt.viewport||I;se.setSize(xe.z*C.transmissionResolutionScale,xe.w*C.transmissionResolutionScale);let ae=C.getRenderTarget(),ue=C.getActiveCubeFace(),be=C.getActiveMipmapLevel();C.setRenderTarget(se),C.getClearColor(j),st=C.getClearAlpha(),st<1&&C.setClearColor(16777215,.5),C.clear(),ie&&W.render(Ct);let Ie=C.toneMapping;C.toneMapping=Ui;let Oe=bt.viewport;if(bt.viewport!==void 0&&(bt.viewport=void 0),f.setupLightsView(bt),oe===!0&&Rt.setGlobalState(C.clippingPlanes,bt),Zt(E,Ct,bt),Qt.updateMultisampleRenderTarget(se),Qt.updateRenderTargetMipmap(se),ge.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ve=0,Tn=Y.length;Ve<Tn;Ve++){let Ne=Y[Ve],{object:cn,geometry:An,material:ye,group:bn}=Ne;if(ye.side===qe&&cn.layers.test(bt.layers)){let Je=ye.side;ye.side=Jn,ye.needsUpdate=!0,Yt(cn,Ct,bt,An,ye,bn),ye.side=Je,ye.needsUpdate=!0,ve=!0}}ve===!0&&(Qt.updateMultisampleRenderTarget(se),Qt.updateRenderTargetMipmap(se))}C.setRenderTarget(ae,ue,be),C.setClearColor(j,st),Oe!==void 0&&(bt.viewport=Oe),C.toneMapping=Ie}function Zt(E,Y,Ct){let bt=Y.isScene===!0?Y.overrideMaterial:null;for(let wt=0,se=E.length;wt<se;wt++){let xe=E[wt],{object:ae,geometry:ue,group:be}=xe,Ie=xe.material;Ie.allowOverride===!0&&bt!==null&&(Ie=bt),ae.layers.test(Ct.layers)&&Yt(ae,Y,Ct,ue,Ie,be)}}function Yt(E,Y,Ct,bt,wt,se){k!==null&&wt.isNodeMaterial&&k.setObject(E,wt),E.onBeforeRender(C,Y,Ct,bt,wt,se),E.modelViewMatrix.multiplyMatrices(Ct.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),wt.onBeforeRender(C,Y,Ct,bt,E,se),wt.transparent===!0&&wt.side===qe&&wt.forceSinglePass===!1?(wt.side=Jn,wt.needsUpdate=!0,C.renderBufferDirect(Ct,Y,bt,wt,E,se),wt.side=Gn,wt.needsUpdate=!0,C.renderBufferDirect(Ct,Y,bt,wt,E,se),wt.side=qe):C.renderBufferDirect(Ct,Y,bt,wt,E,se),E.onAfterRender(C,Y,Ct,bt,wt,se)}function te(E){let Y=0;for(let Ct of E)Ct.texture!==null&&Y++;return Y}function de(E,Y,Ct){Y.isScene!==!0&&(Y=me);let bt=Xt.get(E),wt=f.state.lights,se=f.state.shadowsArray,xe=wt.state.version,ae=Q.getParameters(E,wt.state,se,Y,Ct,f.state.lightProbeGridArray),ue=Q.getProgramCacheKey(ae),be=bt.programs;bt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,bt.fog=Y.fog;let Ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;bt.envMap=D.get(E.envMap||bt.environment,Ie),bt.envMapRotation=bt.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,be===void 0&&(E.addEventListener("dispose",et),be=new Map,bt.programs=be,bt.programVariants=new Map);let Oe=be.get(ue);if(Oe!==void 0){if(bt.currentProgram===Oe&&bt.lightsStateVersion===xe)return je(E,ae),Oe}else ae.uniforms=Q.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,Ct,ae),E.onBeforeCompile(ae,C),Oe=Q.acquireProgram(ae,ue),be.set(ue,Oe),bt.uniforms=ae.uniforms;let ve=bt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ve.clippingPlanes=Rt.uniform),je(E,ae),bt.needsLights=an(E),bt.lightsStateVersion=xe,bt.needsLights&&(ve.ambientLightColor.value=wt.state.ambient,ve.lightProbe.value=wt.state.probe,ve.sunLights.value=wt.state.sun,ve.sunLightShadows.value=wt.state.sunShadow,ve.directionalLights.value=wt.state.directional,ve.directionalLightShadows.value=wt.state.directionalShadow,ve.spotLights.value=wt.state.spot,ve.spotLightShadows.value=wt.state.spotShadow,ve.rectAreaLights.value=wt.state.rectArea,ve.ltc_1.value=wt.state.rectAreaLTC1,ve.ltc_2.value=wt.state.rectAreaLTC2,ve.pointLights.value=wt.state.point,ve.pointLightShadows.value=wt.state.pointShadow,ve.hemisphereLights.value=wt.state.hemi,ve.sunShadowMatrix.value=wt.state.sunShadowMatrix,ve.sunShadowCascade.value=wt.state.sunShadowCascade,ve.directionalShadowMatrix.value=wt.state.directionalShadowMatrix,ve.spotLightMatrix.value=wt.state.spotLightMatrix,ve.spotLightMap.value=wt.state.spotLightMap,ve.pointShadowMatrix.value=wt.state.pointShadowMatrix),bt.numLightProbeGrids=te(f.state.lightProbeGridArray),bt.currentProgram=Oe,bt.uniformsList=null,Oe}function Se(E,Y,Ct,bt,wt){let se=Xt.get(E),xe=se.currentProgram.id+","+bt+","+wt,ae=se.programVariants.get(xe);return ae===void 0?(ae=de(E,Y,Ct),se.programVariants.set(xe,ae)):(se.currentProgram=ae,se.uniformsList=null,se.outputColorSpace=bt,se.toneMapping=wt),ae}function we(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function je(E,Y){let Ct=Xt.get(E);Ct.outputColorSpace=Y.outputColorSpace,Ct.batching=Y.batching,Ct.batchingColor=Y.batchingColor,Ct.instancing=Y.instancing,Ct.instancingColor=Y.instancingColor,Ct.instancingMorph=Y.instancingMorph,Ct.skinning=Y.skinning,Ct.morphTargets=Y.morphTargets,Ct.morphNormals=Y.morphNormals,Ct.morphColors=Y.morphColors,Ct.morphTargetsCount=Y.morphTargetsCount,Ct.numClippingPlanes=Y.numClippingPlanes,Ct.numIntersection=Y.numClipIntersection,Ct.vertexAlphas=Y.vertexAlphas,Ct.vertexTangents=Y.vertexTangents,Ct.toneMapping=Y.toneMapping}function nn(E,Y,Ct,bt,wt){Y.isScene!==!0&&(Y=me),Qt.resetTextureUnits();let se=Y.fog,xe=bt.isMeshStandardMaterial||bt.isMeshLambertMaterial||bt.isMeshPhongMaterial?Y.environment:null,ae=gt===null?C.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ze.workingColorSpace,ue=bt.isMeshStandardMaterial||bt.isMeshLambertMaterial&&!bt.envMap||bt.isMeshPhongMaterial&&!bt.envMap,be=D.get(bt.envMap||xe,ue),Ie=bt.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,Oe=!!Ct.attributes.tangent&&(!!bt.normalMap||bt.anisotropy>0),ve=!!Ct.morphAttributes.position,Ve=!!Ct.morphAttributes.normal,Tn=!!Ct.morphAttributes.color,Ne=Ui;bt.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ne=C.toneMapping);let cn=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,An=cn!==void 0?cn.length:0,ye=Xt.get(bt),bn=f.state.lights;if(oe===!0&&(ce===!0||E!==O)){let un=E===O&&bt.id===rt;Rt.setState(bt,E,un)}let Je=!1,$i=!1;bt.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==bn.state.version||wt.isBatchedMesh&&ye.batching===!1||!wt.isBatchedMesh&&ye.batching===!0||wt.isBatchedMesh&&ye.batchingColor===!0&&wt._colorsTexture===null||wt.isBatchedMesh&&ye.batchingColor===!1&&wt._colorsTexture!==null||wt.isInstancedMesh&&ye.instancing===!1||!wt.isInstancedMesh&&ye.instancing===!0||wt.isSkinnedMesh&&ye.skinning===!1||!wt.isSkinnedMesh&&ye.skinning===!0||wt.isInstancedMesh&&ye.instancingColor===!0&&wt.instanceColor===null||wt.isInstancedMesh&&ye.instancingColor===!1&&wt.instanceColor!==null||wt.isInstancedMesh&&ye.instancingMorph===!0&&wt.morphTexture===null||wt.isInstancedMesh&&ye.instancingMorph===!1&&wt.morphTexture!==null||ye.envMap!==be||bt.fog===!0&&ye.fog!==se||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Rt.numPlanes||ye.numIntersection!==Rt.numIntersection)||ye.vertexAlphas!==Ie||ye.vertexTangents!==Oe||ye.morphTargets!==ve||ye.morphNormals!==Ve||ye.morphColors!==Tn||ye.morphTargetsCount!==An||ye.numLightProbeGrids!==te(f.state.lightProbeGridArray)?Je=!0:(ye.outputColorSpace!==ae||ye.toneMapping!==Ne)&&($i=!0):(Je=!0,ye.__version=bt.version);let Nn=ye.currentProgram;(Je===!0||$i===!0)&&(Nn=$i===!0?Se(bt,Y,wt,ae,Ne):de(bt,Y,wt),k&&bt.isNodeMaterial&&k.onUpdateProgram(bt,Nn,ye));let Qn=!1,Oi=!1,Ji=!1,Be=Nn.getUniforms(),Un=ye.uniforms;if(Vt.useProgram(Nn.program)&&(Qn=!0,Oi=!0,Ji=!0),bt.id!==rt&&(rt=bt.id,Oi=!0),Qn||O!==E){Vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Be.setValue(J,"projectionMatrix",E.projectionMatrix),Be.setValue(J,"viewMatrix",E.matrixWorldInverse);let Pn=Be.map.cameraPosition;Pn!==void 0&&Pn.setValue(J,ee.setFromMatrixPosition(E.matrixWorld)),fe.logarithmicDepthBuffer&&Be.setValue(J,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(bt.isMeshPhongMaterial||bt.isMeshToonMaterial||bt.isMeshLambertMaterial||bt.isMeshBasicMaterial||bt.isMeshStandardMaterial||bt.isShaderMaterial)&&Be.setValue(J,"isOrthographic",E.isOrthographicCamera===!0),O!==E&&(O=E,Oi=!0,Ji=!0)}if(ye.needsLights&&(bn.state.sunShadowMap.length>0&&Be.setValue(J,"sunShadowMap",bn.state.sunShadowMap,Qt),bn.state.directionalShadowMap.length>0&&Be.setValue(J,"directionalShadowMap",bn.state.directionalShadowMap,Qt),bn.state.spotShadowMap.length>0&&Be.setValue(J,"spotShadowMap",bn.state.spotShadowMap,Qt),bn.state.pointShadowMap.length>0&&Be.setValue(J,"pointShadowMap",bn.state.pointShadowMap,Qt)),wt.isSkinnedMesh){Be.setOptional(J,wt,"bindMatrix"),Be.setOptional(J,wt,"bindMatrixInverse");let un=wt.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Be.setValue(J,"boneTexture",un.boneTexture,Qt))}wt.isBatchedMesh&&(Be.setOptional(J,wt,"batchingTexture"),Be.setValue(J,"batchingTexture",wt._matricesTexture,Qt),Be.setOptional(J,wt,"batchingIdTexture"),Be.setValue(J,"batchingIdTexture",wt._indirectTexture,Qt),Be.setOptional(J,wt,"batchingColorTexture"),wt._colorsTexture!==null&&Be.setValue(J,"batchingColorTexture",wt._colorsTexture,Qt));let ui=Ct.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&It.update(wt,Ct,Nn),(Oi||ye.receiveShadow!==wt.receiveShadow)&&(ye.receiveShadow=wt.receiveShadow,Be.setValue(J,"receiveShadow",wt.receiveShadow)),(bt.isMeshStandardMaterial||bt.isMeshLambertMaterial||bt.isMeshPhongMaterial)&&bt.envMap===null&&Y.environment!==null&&(Un.envMapIntensity.value=Y.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=WM()),Oi){if(Be.setValue(J,"toneMappingExposure",C.toneMappingExposure),ye.needsLights&&Ye(Un,Ji),se&&bt.fog===!0&&Pt.refreshFogUniforms(Un,se),Pt.refreshMaterialUniforms(Un,bt,q,Lt,f.state.transmissionRenderTarget[E.id]),ye.needsLights&&ye.numLightProbeGrids>0){let un=M,Pn=0;for(let oi of f.state.lightProbeGridArray)oi.texture!==null&&(un.textures[Pn]=oi.texture,un.min[Pn]=oi.boundingBox.min,un.max[Pn]=oi.boundingBox.max,un.resolution[Pn]=oi.resolution,Pn++);for(let oi in un)un[oi].length=Pn;Un.probesSH.value=un.textures,Un.probesMin.value=un.min,Un.probesMax.value=un.max,Un.probesResolution.value=un.resolution}ca.upload(J,we(ye),Un,Qt)}if(bt.isShaderMaterial&&bt.uniformsNeedUpdate===!0&&(ca.upload(J,we(ye),Un,Qt),bt.uniformsNeedUpdate=!1),bt.isSpriteMaterial&&Be.setValue(J,"center",wt.center),Be.setValue(J,"modelViewMatrix",wt.modelViewMatrix),Be.setValue(J,"normalMatrix",wt.normalMatrix),Be.setValue(J,"modelMatrix",wt.matrixWorld),bt.uniformsGroups!==void 0){let un=bt.uniformsGroups;for(let Pn=0,oi=un.length;Pn<oi;Pn++){let va=un[Pn];dt.update(va,Nn),dt.bind(va,Nn)}}return Nn}function Ye(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function an(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(E,Y,Ct){let bt=Xt.get(E);bt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,bt.__autoAllocateDepthBuffer===!1&&(bt.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=Y,Xt.get(E.depthTexture).__webglTexture=bt.__autoAllocateDepthBuffer?void 0:Ct,bt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let Ct=Xt.get(E);Ct.__webglFramebuffer=Y,Ct.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,Ct=0){gt=E,z=Y,Z=Ct;let bt=null,wt=!1,se=!1;if(E){let ae=Xt.get(E);if(ae.__useDefaultFramebuffer!==void 0){Vt.bindFramebuffer(J.FRAMEBUFFER,ae.__webglFramebuffer),I.copy(E.viewport),_t.copy(E.scissor),xt=E.scissorTest,Vt.viewport(I),Vt.scissor(_t),Vt.setScissorTest(xt),rt=-1;return}else if(ae.__webglFramebuffer===void 0)Qt.setupRenderTarget(E);else if(ae.__hasExternalTextures)Qt.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(ae.__boundDepthTexture!==Ie){if(Ie!==null&&Xt.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(E)}}let ue=E.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(se=!0);let be=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(be[Y])?bt=be[Y][Ct]:bt=be[Y],wt=!0):E.samples>0&&Qt.useMultisampledRTT(E)===!1?bt=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(be)?bt=be[Ct]:bt=be,I.copy(E.viewport),_t.copy(E.scissor),xt=E.scissorTest}else I.copy(zt).multiplyScalar(q).floor(),_t.copy(Jt).multiplyScalar(q).floor(),xt=Wt;if(Ct!==0&&(bt=H),Vt.bindFramebuffer(J.FRAMEBUFFER,bt)&&Vt.drawBuffers(E,bt),Vt.viewport(I),Vt.scissor(_t),Vt.setScissorTest(xt),wt){let ae=Xt.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ae.__webglTexture,Ct)}else if(se){let ae=Y;for(let ue=0;ue<E.textures.length;ue++){let be=Xt.get(E.textures[ue]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+ue,be.__webglTexture,Ct,ae)}}else if(E!==null&&Ct!==0){let ae=Xt.get(E.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ae.__webglTexture,Ct)}rt=-1};function Yn(E){let Y=Xt.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=fe.textureFormatReadable(E.format),Y.__typeReadable=fe.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,Ct,bt,wt,se,xe,ae=0){if(!(E&&E.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(ue=ue[xe],Array.isArray(ue)&&(ue=ue[0])),ue){Vt.bindFramebuffer(J.FRAMEBUFFER,ue);try{let be=E.textures[ae],Ie=be.format,Oe=be.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ae);let ve=Yn(be);if(ve.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-bt&&Ct>=0&&Ct<=E.height-wt&&J.readPixels(Y,Ct,bt,wt,U.convert(Ie),U.convert(Oe),se)}finally{let be=gt!==null?Xt.get(gt).__webglFramebuffer:null;Vt.bindFramebuffer(J.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(E,Y,Ct,bt,wt,se,xe,ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(ue=ue[xe],Array.isArray(ue)&&(ue=ue[0])),ue)if(Y>=0&&Y<=E.width-bt&&Ct>=0&&Ct<=E.height-wt){Vt.bindFramebuffer(J.FRAMEBUFFER,ue);let be=E.textures[ae],Ie=be.format,Oe=be.type;E.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+ae);let ve=Yn(be);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ve),J.bufferData(J.PIXEL_PACK_BUFFER,se.byteLength,J.STREAM_READ),J.readPixels(Y,Ct,bt,wt,U.convert(Ie),U.convert(Oe),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Tn=gt!==null?Xt.get(gt).__webglFramebuffer:null;Vt.bindFramebuffer(J.FRAMEBUFFER,Tn);let Ne=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Jp(J,Ne,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ve),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,se),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Ve),J.deleteSync(Ne),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,Ct=0){let bt=Math.pow(2,-Ct),wt=Math.floor(E.image.width*bt),se=Math.floor(E.image.height*bt),xe=Y!==null?Y.x:0,ae=Y!==null?Y.y:0;Qt.setTexture2D(E,0),J.copyTexSubImage2D(J.TEXTURE_2D,Ct,0,0,xe,ae,wt,se),Vt.unbindTexture()},this.copyTextureToTexture=function(E,Y,Ct=null,bt=null,wt=0,se=0){let xe,ae,ue,be,Ie,Oe,ve,Ve,Tn,Ne=E.isCompressedTexture?E.mipmaps[se]:E.image;if(Ct!==null)xe=Ct.max.x-Ct.min.x,ae=Ct.max.y-Ct.min.y,ue=Ct.isBox3?Ct.max.z-Ct.min.z:1,be=Ct.min.x,Ie=Ct.min.y,Oe=Ct.isBox3?Ct.min.z:0;else{let Be=Math.pow(2,-wt);xe=Math.floor(Ne.width*Be),ae=Math.floor(Ne.height*Be),E.isDataArrayTexture?ue=Ne.depth:E.isData3DTexture?ue=Math.floor(Ne.depth*Be):ue=1,be=0,Ie=0,Oe=0}bt!==null?(ve=bt.x,Ve=bt.y,Tn=bt.z):(ve=0,Ve=0,Tn=0);let cn=U.convert(Y.format),An=U.convert(Y.type),ye;Y.isData3DTexture?(Qt.setTexture3D(Y,0),ye=J.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Qt.setTexture2DArray(Y,0),ye=J.TEXTURE_2D_ARRAY):(Qt.setTexture2D(Y,0),ye=J.TEXTURE_2D),Vt.activeTexture(J.TEXTURE0),Vt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Y.flipY),Vt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Vt.pixelStorei(J.UNPACK_ALIGNMENT,Y.unpackAlignment);let bn=Vt.getParameter(J.UNPACK_ROW_LENGTH),Je=Vt.getParameter(J.UNPACK_IMAGE_HEIGHT),$i=Vt.getParameter(J.UNPACK_SKIP_PIXELS),Nn=Vt.getParameter(J.UNPACK_SKIP_ROWS),Qn=Vt.getParameter(J.UNPACK_SKIP_IMAGES);Vt.pixelStorei(J.UNPACK_ROW_LENGTH,Ne.width),Vt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ne.height),Vt.pixelStorei(J.UNPACK_SKIP_PIXELS,be),Vt.pixelStorei(J.UNPACK_SKIP_ROWS,Ie),Vt.pixelStorei(J.UNPACK_SKIP_IMAGES,Oe);let Oi=E.isDataArrayTexture||E.isData3DTexture,Ji=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Be=Xt.get(E),Un=Xt.get(Y),ui=Xt.get(Be.__renderTarget),un=Xt.get(Un.__renderTarget);Vt.bindFramebuffer(J.READ_FRAMEBUFFER,ui.__webglFramebuffer),Vt.bindFramebuffer(J.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Pn=0;Pn<ue;Pn++)Oi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,wt,Oe+Pn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xt.get(Y).__webglTexture,se,Tn+Pn)),J.blitFramebuffer(be,Ie,be+xe,Ie+ae,ve,Ve,ve+xe,Ve+ae,J.DEPTH_BUFFER_BIT,J.NEAREST);Vt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(wt!==0||E.isRenderTargetTexture||Xt.has(E)){let Be=Xt.get(E),Un=Xt.get(Y);Vt.bindFramebuffer(J.READ_FRAMEBUFFER,R),Vt.bindFramebuffer(J.DRAW_FRAMEBUFFER,B);for(let ui=0;ui<ue;ui++)Oi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Be.__webglTexture,wt,Oe+ui):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Be.__webglTexture,wt),Ji?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Un.__webglTexture,se,Tn+ui):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Un.__webglTexture,se),wt!==0?J.blitFramebuffer(be,Ie,be+xe,Ie+ae,ve,Ve,ve+xe,Ve+ae,J.COLOR_BUFFER_BIT,J.NEAREST):Ji?J.copyTexSubImage3D(ye,se,ve,Ve,Tn+ui,be,Ie,xe,ae):J.copyTexSubImage2D(ye,se,ve,Ve,be,Ie,xe,ae);Vt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ji?E.isDataTexture||E.isData3DTexture?J.texSubImage3D(ye,se,ve,Ve,Tn,xe,ae,ue,cn,An,Ne.data):Y.isCompressedArrayTexture?J.compressedTexSubImage3D(ye,se,ve,Ve,Tn,xe,ae,ue,cn,Ne.data):J.texSubImage3D(ye,se,ve,Ve,Tn,xe,ae,ue,cn,An,Ne):E.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,se,ve,Ve,xe,ae,cn,An,Ne.data):E.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,se,ve,Ve,Ne.width,Ne.height,cn,Ne.data):J.texSubImage2D(J.TEXTURE_2D,se,ve,Ve,xe,ae,cn,An,Ne);Vt.pixelStorei(J.UNPACK_ROW_LENGTH,bn),Vt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Je),Vt.pixelStorei(J.UNPACK_SKIP_PIXELS,$i),Vt.pixelStorei(J.UNPACK_SKIP_ROWS,Nn),Vt.pixelStorei(J.UNPACK_SKIP_IMAGES,Qn),se===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&J.generateMipmap(ye),Vt.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&Qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qt.setTextureCube(E,0):E.isData3DTexture?Qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qt.setTexture2DArray(E,0):Qt.setTexture2D(E,0),Vt.unbindTexture()},this.resetState=function(){z=0,Z=0,gt=null,Vt.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}};var k0={type:"change"},kf={type:"start"},G0={type:"end"},Su=new zs,H0=new Mi,XM=Math.cos(70*wn.DEG2RAD),Xn=new K,pi=2*Math.PI,rn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zf=1e-6,wu=class extends Mo{constructor(t,e=null){super(t,e),this.state=rn.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new Rn,this._lastTargetPosition=new K,this._quat=new Rn().setFromUnitVectors(t.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ia,this._sphericalDelta=new ia,this._scale=1,this._panOffset=new K,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new K,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qM.bind(this),this._onPointerDown=YM.bind(this),this._onPointerUp=KM.bind(this),this._onContextMenu=e2.bind(this),this._onMouseWheel=JM.bind(this),this._onKeyDown=jM.bind(this),this._onTouchStart=QM.bind(this),this._onTouchMove=t2.bind(this),this._onMouseDown=ZM.bind(this),this._onMouseMove=$M.bind(this),this._interceptControlDown=n2.bind(this),this._interceptControlUp=i2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(k0),this.update(),this.state=rn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xn.copy(e).sub(this.target),Xn.applyQuaternion(this._quat),this._spherical.setFromVector3(Xn),this.autoRotate&&this.state===rn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pi:n>Math.PI&&(n-=pi),s<-Math.PI?s+=pi:s>Math.PI&&(s-=pi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Xn.setFromSpherical(this._spherical),Xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Xn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new K(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Su.origin.copy(this.object.position),Su.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Su.direction))<XM?this.object.lookAt(this.target):(H0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Su.intersectPlane(H0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zf||this._lastTargetPosition.distanceToSquared(this.target)>zf?(this.dispatchEvent(k0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pi/60*this.autoRotateSpeed*t:pi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xn.setFromMatrixColumn(e,0),Xn.multiplyScalar(-t),this._panOffset.add(Xn)}_panUp(t,e){this.screenSpacePanning===!0?Xn.setFromMatrixColumn(e,1):(Xn.setFromMatrixColumn(e,0),Xn.crossVectors(this.object.up,Xn)),Xn.multiplyScalar(t),this._panOffset.add(Xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xn.copy(s).sub(this.target);let r=Xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ne,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function YM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function KM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(G0),this.state=rn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ZM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=rn.DOLLY;break;case Vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rn.ROTATE}break;case Vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rn.PAN}break;default:this.state=rn.NONE}this.state!==rn.NONE&&this.dispatchEvent(kf)}function $M(i){switch(this.state){case rn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case rn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case rn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function JM(i){this.enabled===!1||this.enableZoom===!1||this.state!==rn.NONE||(i.preventDefault(),this.dispatchEvent(kf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(G0))}function jM(i){this.enabled!==!1&&this._handleKeyDown(i)}function QM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1){this.state=rn.NONE;break}this._handleTouchStartRotate(i),this.state=rn.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1){this.state=rn.NONE;break}this._handleTouchStartPan(i),this.state=rn.TOUCH_PAN;break;default:this.state=rn.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=rn.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=rn.TOUCH_DOLLY_ROTATE;break;default:this.state=rn.NONE}break;default:this.state=rn.NONE}this.state!==rn.NONE&&this.dispatchEvent(kf)}function t2(i){switch(this._trackPointer(i),this.state){case rn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case rn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case rn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case rn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=rn.NONE}}function e2(i){this.enabled!==!1&&i.preventDefault()}function n2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function i2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Om=Nd(W0(),1);var jn=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var mi={transparent:!0,depthWrite:!1,blending:Ec,blendEquation:ns,blendSrc:wo,blendDst:So,blendEquationAlpha:ns,blendSrcAlpha:Cc,blendDstAlpha:So},Oo=`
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
`;function X0(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Kt("#02b4f5")},uC2:{value:new Kt("#f8fafc")},uC3:{value:new Kt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Kt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new Kt("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uReduce:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function Y0(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function q0(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function s2(){let i=new pn;return i.setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new Xe([0,0,2,0,0,2],2)),i}var Bo=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,r2=`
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
`,a2=`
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
`,o2=`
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
`,l2=`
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
`,c2=`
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
`;function K0(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let R=e.getExtension("WEBGL_debug_renderer_info"),B=String(R?e.getParameter(R.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(B)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),a=!s&&r,o=r?Ai:ri,l=0;if(a&&!t&&typeof e.getInternalformatParameter=="function"&&e.RGBA16F)try{let R=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);R&&R.length&&R[0]>=2&&(l=2)}catch{}let c=new ne,u=new fr(-1,1,1,-1,0,1),p=new or,h=s2(),d=new Te({uniforms:{tSrc:{value:null},uTexel:{value:new ne},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:Bo,fragmentShader:r2,depthTest:!1,depthWrite:!1}),m=new Te({uniforms:{tSrc:{value:null},uTexel:{value:new ne}},vertexShader:Bo,fragmentShader:a2,depthTest:!1,depthWrite:!1}),y=new Te({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new ne},uWeight:{value:.85}},vertexShader:Bo,fragmentShader:o2,depthTest:!1,depthWrite:!1}),v=new Te({uniforms:{tSrc:{value:null},uTexel:{value:new ne},uPass:{value:0}},vertexShader:Bo,fragmentShader:l2,depthTest:!1,depthWrite:!1}),g=new Te({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1}},vertexShader:Bo,fragmentShader:c2,depthTest:!1,depthWrite:!1}),w=new he(h,g);w.frustumCulled=!1,p.add(w);let S=null,M=[],T=[],f=null,x=null,_=0,N=0;function C(R,B,z={}){return new $n(Math.max(1,R),Math.max(1,B),{type:o,minFilter:Ln,magFilter:Ln,wrapS:bi,wrapT:bi,depthBuffer:!!z.depth,stencilBuffer:!1,samples:z.samples||0})}function L(R,B){if(!a||(R=Math.max(2,Math.floor(R)),B=Math.max(2,Math.floor(B)),R===_&&B===N&&S))return;k(),_=R,N=B,S=C(R,B,{depth:!0,samples:l}),M=[],T=[];let z=Math.max(2,R>>1),Z=Math.max(2,B>>1);for(let O=0;O<4;O++)M.push(C(z,Z)),O<3&&T.push(C(z,Z)),z=Math.max(2,z>>1),Z=Math.max(2,Z>>1);let gt=Math.max(2,R>>2),rt=Math.max(2,B>>2);f=C(gt,rt),x=C(gt,rt)}function k(){S&&(S.dispose(),S=null),M.forEach(R=>R.dispose()),M=[],T.forEach(R=>R.dispose()),T=[],f&&(f.dispose(),f=null),x&&(x.dispose(),x=null)}function H(R,B,{tier:z=2,showK:Z=1,energy:gt=.5,thermal:rt=0,strobe:O=0}={}){if(!a||z<=0||Z<.04)return i.render(R,B),!1;let I=i.getDrawingBufferSize(c);if(L(I.x,I.y),!S)return i.render(R,B),!1;let _t=i.toneMapping,xt=i.autoClear;try{i.toneMapping=Ui,i.autoClear=!0,i.setRenderTarget(S),i.render(R,B),w.material=d,d.uniforms.tSrc.value=S.texture,d.uniforms.uTexel.value.set(1/_,1/N),d.uniforms.uThreshold.value=.88-.08*Math.min(1,rt+O*.5),i.setRenderTarget(M[0]),i.render(p,u);let j=z>=2?4:3;w.material=m;for(let q=1;q<j;q++){let Ht=M[q-1];m.uniforms.tSrc.value=Ht.texture,m.uniforms.uTexel.value.set(1/Ht.width,1/Ht.height),i.setRenderTarget(M[q]),i.render(p,u)}w.material=y;let st=M[j-1];for(let q=j-2;q>=0;q--)y.uniforms.tSrc.value=st.texture,y.uniforms.tPrev.value=M[q].texture,y.uniforms.uTexel.value.set(1/st.width,1/st.height),y.uniforms.uWeight.value=q===0?.92:.82,i.setRenderTarget(T[q]),i.render(p,u),st=T[q];let ft=T[0].texture,Lt=0;z>=2&&(w.material=v,v.uniforms.tSrc.value=M[1].texture,v.uniforms.uTexel.value.set(1/M[1].width,1/M[1].height),v.uniforms.uPass.value=0,i.setRenderTarget(f),i.render(p,u),v.uniforms.tSrc.value=f.texture,v.uniforms.uTexel.value.set(1/f.width,1/f.height),v.uniforms.uPass.value=1,i.setRenderTarget(x),i.render(p,u),ft=x.texture,Lt=(.14+gt*.09+rt*.14+O*.16)*Z),w.material=g,g.uniforms.tScene.value=S.texture,g.uniforms.tBloom.value=T[0].texture,g.uniforms.tStreak.value=ft,g.uniforms.uBloomStrength.value=(.26+gt*.12+rt*.1+O*.1)*Z,g.uniforms.uStreakStrength.value=Lt,g.uniforms.uShow.value=Z,i.setRenderTarget(null),i.render(p,u)}finally{i.setRenderTarget(null),i.toneMapping=_t,i.autoClear=xt}return!0}return{supported:a,render:H,resize(R,B){_&&(R!==_||B!==N)&&L(R,B)},dispose(){k(),h.dispose(),d.dispose(),m.dispose(),y.dispose(),v.dispose(),g.dispose()}}}function Z0(i){return new Te({uniforms:{...i,uMono:{value:0},uBarMode:{value:0},uBarAccent:{value:new Kt("#eef6ff")},uBarHalfW:{value:18}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function $0(i,t,e){return new Te({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:Mn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Ys=Nd(j0(),1),Q0={flow:0,crowd:1,chart:2,lyric:3,vj:4},u2=["flow","crowd","chart","lyric","vj"],tm={cut:0,glitch:1,flash:2,wipe:3,fade:4},h2=[0,280,420,480,700],f2={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},Eu=16,gr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',d2=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,zo=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function nm({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:a}){let o=[],l=new lr(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new sn(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:Eu},()=>new sn(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},u=em(.6,!0,l),p=em(5,!1,l),h=g2(et=>{c.uPopTex.value=et}),d=v2(et=>{c.uYouTex.value=et}),m=!1,y=!1;function v(){m||(m=!0,c.uIcons.value=x2())}function g(et,yt,nt){let Nt=nt.w/nt.h,ut=Nt<1?u:p,at=new Te({uniforms:{...e,...c,uLyTex:ut.u.tex,uLyG:ut.u.g,uLyN:ut.u.n,uLyS:ut.u.s,uLyT:ut.u.t,uFrame:{value:new sn(0,0,1,1)},uGAsp:{value:Nt},uAsp:{value:Nt},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:yt==="side"||yt==="wall"?1:0},uDots:{value:yt==="side"?0:1},uSeed:{value:o.length*1.7}},vertexShader:_2,fragmentShader:M2});et.material=at,et.layers.set(2);let Et={mesh:et,mat:at,role:yt,typo:ut,side:nt.side||(nt.x>.5?"R":"L"),w:nt.w,h:nt.h,x:nt.x,y:nt.y,group:nt.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return o.push(Et),at}function w(){let et=new Map;for(let nt of o)nt.group&&(et.has(nt.group)||et.set(nt.group,[]),et.get(nt.group).push(nt));for(let nt of et.values()){let Nt=Math.min(...nt.map(vt=>vt.x-vt.w/2)),ut=Math.max(...nt.map(vt=>vt.x+vt.w/2)),at=Math.min(...nt.map(vt=>vt.y-vt.h/2)),Et=Math.max(...nt.map(vt=>vt.y+vt.h/2));for(let vt of nt)vt.mat.uniforms.uFrame.value.set((vt.x-vt.w/2-Nt)/(ut-Nt),(vt.y-vt.h/2-at)/(Et-at),vt.w/(ut-Nt),vt.h/(Et-at)),vt.mat.uniforms.uGAsp.value=(ut-Nt)/(Et-at)}for(let nt of o)nt.mat.uniforms.uMirror.value=!nt.group&&nt.x>.5?1:0,nt.delay=nt.role==="side"?0:Math.min(260,Math.abs(nt.x)*5);let yt=o.find(nt=>nt.role==="side");c.uCrowdAsp.value=st.aspect=yt?yt.w/yt.h:.6,st.updateProjectionMatrix()}let S=null,M=[],T=null,f={},x="",_="";function N(et){if(!et||!et.lines){S=null,M=[],T=null,ct=null;return}T={lines:et.lines,beat:et.beat||null,climax:et.climax!=null?+et.climax:null,ballad:!!et.ballad},S=Ys.default.plan(T,{dur:et.dur}),M=Ys.default.notes(T,S.dur);let yt=T.beat?60/T.beat[0]:0;c.uSpan.value=yt?Math.min(3.2,Math.max(1.6,4*yt)):2.5,ct=null}function C(et){et=et||{},et.cues&&(f=et.cues),et.youTitle!=null&&(x=et.youTitle,y=!0),et.you!=null&&(_=et.you,y=!0),c.uYouAsp.value=d.asp,gt=""}let L="",k=0,H=4,R="",B=null,z=!1,Z=!1,gt="",rt=!1,O="",I=-1e9;function _t(){if(!B||!z&&!Z)return;let et=!1,yt=!1;for(let nt=0;nt<o.length;nt++){let Nt=o[nt];(Nt.cur.m==="lyric"||Nt.trDur&&Nt.from.m==="lyric")&&(Nt.typo===u?et=!0:yt=!0)}z&&et&&(u.draw(B.text,B.sub,B.style),z=!1),Z&&yt&&(p.draw(B.text,B.sub,B.style),Z=!1)}function xt(et){if(et&&et.line){let yt=(et.idx!=null?et.idx:"")+"|"+et.line+"|"+(et.sub||"");if(yt!==L){L=yt,R=et.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let nt=T&&et.idx!=null&&T.lines[et.idx];k=nt?nt.t:0,H=nt?Math.max(.8,Ys.default.lineEnd(T,et.idx,S?S.dur:1e9)-nt.t):4;let Nt=T&&(T.ballad||Ys.default.kindOf(nt)==="listen"),ut=n||Nt?3:Math.floor(zo((et.idx||0)*13+5)*3);B={text:R,sub:et.sub||"",style:ut},z=!0,Z=!0,_t()}}rt=!!(et&&et.pop),rt&&j(et.pop,et.popLabel||"",1)}function j(et,yt,nt){let Nt=et+"|"+yt+"|"+nt;Nt!==gt&&(gt=Nt,O=et,h.draw(et,yt),c.uPopDim.value=nt,nt>=1&&(I=performance.now()))}let st=new Hn(60,.6,.5,900);st.layers.set(0),st.layers.enable(3);let ft=null,Lt=0,q=0,Ht=0,re=-1e9,zt=0,Jt=0,Wt=16.7,Ut="",Gt=0,oe=8,ce=0,jt=!1,ee=!1,$t=new K,me=new K,ie=new K,_e=new K,J=new K,Me=a&&a.cage?new K(a.cage.x,a.cage.y,a.cage.z):new K(0,5,(a?a.front:-20)-8),ge=null,fe=null;function Vt(){return fe||(fe=new Di(new Si({map:y2(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:Mn})),fe.layers.set(3),fe.visible=!!ge,fe.scale.set(2.2,2.2,1),ge&&fe.position.copy(_e),t.add(fe),fe)}function St(et){ge=et||null,et&&_e.set(et.x,et.y+1.25,et.z),fe&&(fe.visible=!!et,et&&fe.position.copy(_e))}let Xt=r.length?Array.from({length:6},(et,yt)=>r[Math.floor(zo(yt*97+11)*r.length)]):[];function Qt(et,yt,nt){let Nt=a,ut=(Nt.front+Nt.back)/2,at=Nt.back-Nt.front,Et=Nt.width,vt=lt=>d2(Math.min(1,Math.max(0,lt))),tt=60;if(et==="cageLow"){let lt=ce>.5?1:-1,kt=vt(yt/Math.max(3.5,nt));$t.set(Me.x+lt*(3.2-kt*1.4),Me.y+(a.drum?.5:-.6)+kt*.4,Me.z+6.5-kt*1.2),me.set(Me.x,Me.y+1.65,Me.z),tt=40-6*kt}else if(et==="cageOrbit"){let lt=ce>.5?1:-1,kt=lt*(.42+yt*.09),qt=7.4;$t.set(Me.x+Math.sin(kt)*qt,Me.y+1.4+Math.sin(yt*.25)*.35,Me.z+Math.cos(kt)*qt),me.set(Me.x,Me.y+1.55,Me.z),tt=38}else if(et==="bandLow"){let lt=ce>.5?1:-1,kt=vt(yt/Math.max(4,nt));$t.set(lt*(8.5-kt*5),Nt.top+1.35,Nt.front-.6),me.set(-lt*3.5,Nt.top+1.9,Me.z+2.5),tt=44}else if(et==="crane"){let lt=vt(yt/3.5);$t.set(Math.sin(yt*.12)*4,Nt.top+3+(Nt.truss+6-Nt.top-3)*lt,Nt.front-1-4*lt),me.set(0,0,Nt.front+at*(.35+.15*lt)),tt=72-8*lt}else if(et==="low"){let lt=ce>.5?1:-1;$t.set(lt*(5+yt*.4),1.25,Nt.front+1.2),me.set(-lt*(2+yt*.6),2.4,Nt.front+Math.min(28,at*.4)),tt=74}else if(et==="push"&&Xt.length){let lt=Xt[Math.floor(ce*Xt.length)],kt=vt(yt/Math.max(4,nt));$t.set(lt.x*.15,Nt.top+2.6+kt*.5,Nt.front+.5+3*kt),me.set(lt.x,lt.y+1.2,lt.z),tt=46-18*kt}else{let lt=Math.sin(ce*6.28+yt*.16);$t.set(0,Nt.top+2.4,Nt.front+.6),me.set(lt*Et*.32,2.5+at*.04,ut),tt=58}if(et==="you"&&ge){Qt("pan",yt,nt),J.copy(me);let lt=vt((yt-.6)/1.1),kt=vt((yt-1.2)/1.8),qt=$t.distanceTo(_e);return me.lerpVectors(J,_e,lt),tt=58+(2*Math.atan(3.5/qt)*180/Math.PI-58)*kt,D=kt,tt}return tt}let D=0;function b(et,yt,nt){let Nt=Math.max(0,yt-Gt);D=0;let ut=Qt(Ut,n?4:Nt,oe);if(n||($t.x+=Math.sin(et*.0011)*.05,$t.y+=Math.sin(et*.0017)*.04+nt*.04,me.x+=Math.sin(et*7e-4)*.15),st.position.copy($t),st.fov=ut,st.updateProjectionMatrix(),st.lookAt(me),Ut==="you"&&ge&&D>.05){(y||!d.ready())&&(y=!1,d.draw(x,_)),ie.copy(_e).project(st);let at=ie.z<1&&Math.abs(ie.x)<1.2&&Math.abs(ie.y)<1.2;c.uYou.value.set((ie.x+1)/2,(ie.y+1)/2,D,at?1:0)}else c.uYou.value.w=0}let G=["cageLow","cageOrbit","bandLow"],ct=null,Q=null,Pt=-1;function Ot(et,yt){let nt=et.role==="side"?et.side==="R"?yt.R:yt.L:yt.looks&&yt.looks[et.role]||{m:"flow"};return!ee&&nt.m==="chart"&&(et.role==="side"?nt=et.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:et.role==="wall"?nt={m:"vj",vj:2}:et.role==="riser"?nt={m:"vj",vj:0}:nt={m:"flow"}),nt}function Mt(et){if(!et)return"";if(!ee&&et.type==="chart")return G[Math.floor(zo(Math.round(et.t0*10)+17)*G.length)];if(!ee&&et.cam&&et.cam!=="you"&&et.cam!=="crane"){let yt=zo(Math.round(et.t0*10)+29);if(yt<.55)return G[Math.floor(yt/.55*G.length)]}return et.cam||""}function Rt(et,yt,nt){Q=et;let Nt=Mt(et);Nt&&(Ut!==Nt||Gt!==et.t0)&&(Ut=Nt,Gt=et.t0,oe=et.t1-et.t0,ce=zo(Math.round(et.t0*10)+3)),Nt||(Ut="");let ut=tm[et.tr]||0;n&&ut&&(ut=tm.fade);for(let at of o){let Et=Ot(at,et);if(Et.m===at.cur.m&&(Et.vj||0)===(at.cur.vj||0))continue;at.from=at.cur,at.cur=Et;let vt=at.mat.uniforms;vt.uModeA.value=Q0[at.from.m],vt.uVjA.value=at.from.vj||0,vt.uModeB.value=Q0[Et.m],vt.uVjB.value=Et.vj||0,vt.uTrType.value=ut,at.trAt=yt,at.trDur=h2[ut],vt.uTr.value=at.trDur?0:1}}function Ft(et){ee=!!et,ee&&v(),ct=null}function W(et,yt,nt,Nt){let ut=nt&&nt.t!=null?nt.t:et/1e3,at,Et;Nt?S&&nt?(Pt=Ys.default.at(S,ut),at=S.segs[Pt],Et="b"+Pt):(at=Ys.default.idle(et/1e3),Et="i"+at.key,Pt=-1):(at=Ys.default.standby(),Et="standby",Pt=-1),Et!==ct&&(ct=Et,Rt(at,et,ut));for(let qt of o){if(!qt.trDur)continue;let Zt=(et-qt.trAt-qt.delay)/qt.trDur;qt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,Zt)),Zt>=1&&(qt.trDur=0)}jt=o.some(qt=>qt.cur.m==="crowd"||qt.trDur&&qt.from.m==="crowd"),jt?(Vt(),b(et,S&&nt?ut:et/1e3,nt&&nt.hit||0)):c.uYou.value.w=0;let vt=T&&T.beat;c.uBeatX.value=vt?(ut-vt[1])/(60/vt[0]):-1,c.uBeatP.value=vt?60/vt[0]:.5;let tt=0,lt=null;if(M.length&&S&&nt){let qt=0,Zt=M.length;for(;qt<Zt;){let Yt=qt+Zt>>1;M[Yt].t+M[Yt].len<ut-.35?qt=Yt+1:Zt=Yt}for(let Yt=qt;Yt<M.length&&tt<Eu;Yt++){let te=M[Yt];if(te.t>ut+c.uSpan.value*1.05)break;c.uNotes.value[tt++].set(te.t-ut,f2[te.kind]||0,te.len,te.first?1:0),!lt&&te.t>ut&&(lt=te)}}c.uNoteN.value=tt,!rt&&lt&&f[lt.kind]&&j(lt.kind==="call"&&lt.label?lt.label:f[lt.kind],"NEXT",.55);let kt=rt?1:lt?.85:0;c.uPop.value+=(kt-c.uPop.value)*Math.min(1,yt*(kt>c.uPop.value?12:5)),!n&&rt&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(et-I)/300))),_t(),u.u.t.value.x=p.u.t.value.x=S&&nt?ut-k:99,u.u.t.value.y=p.u.t.value.y=H}let It=new es,V=new Pe,P=new K,U=s?[160,240,360]:[160,240,360,480,640];function X(et,yt,nt,Nt){if(Wt+=((nt||16.7)-Wt)*.08,!jt)return;V.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),It.setFromProjectionMatrix(V);let ut=0;for(let vt of o){if(vt.cur.m!=="crowd"&&!(vt.trDur&&vt.from.m==="crowd"))continue;vt.mesh.getWorldPosition(P),vt.mesh.geometry.boundingSphere||vt.mesh.geometry.computeBoundingSphere();let tt=vt.mesh.geometry.boundingSphere.radius*Math.max(vt.mesh.scale.x,vt.mesh.scale.y);if(!It.intersectsSphere({center:P,radius:tt}))continue;let lt=Math.max(1,et.position.distanceTo(P));ut=Math.max(ut,vt.h/(2*lt*Math.tan(et.fov*Math.PI/360))*yt)}if(ut<24)return;let at=U.find(vt=>vt>=ut*1.1)||U[U.length-1];if(at!==q&&(q=at,Ht=Nt),!ft||at!==Lt&&Nt-Ht>1e3){Lt=at;let vt=Math.round(Lt*c.uCrowdAsp.value);ft?ft.setSize(vt,Lt):(ft=new $n(vt,Lt,{minFilter:Ln,magFilter:Ln,depthBuffer:!0}),c.uCrowd.value=ft.texture)}if(Jt=Wt<18?s?20:30:Wt<24?s?15:24:Wt<33?12:8,ut<140&&(Jt=Math.min(Jt,15)),Nt-re<1e3/Jt-2)return;re=Nt;let Et=i.getRenderTarget();i.setRenderTarget(ft),i.render(t,st),i.setRenderTarget(Et),zt++}let dt={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function $(){return Q&&(dt.type=Q.type,dt.tr=Q.tr,dt.t0=Q.t0,dt.key=Pt>=0?ct:Q.key),dt.next=S&&Pt>=0&&S.segs[Pt+1]||null,dt}function it(et){c.uLvl.value=et}let mt=()=>c.uLvl.value;function Dt(){let et=nt=>o.filter(Nt=>Nt.role===nt),yt={};for(let nt of o)nt.role!=="side"&&!(nt.role in yt)&&(yt[nt.role]=nt.cur.m+(nt.cur.m==="vj"?nt.cur.vj:""));return{seg:Pt,type:Q?Q.type:"",cam:Ut,chartMode:ee,side:et("side").map(nt=>nt.cur.m+(nt.cur.m==="vj"?nt.cur.vj:"")),roles:yt,count:o.length,tr:o.map(nt=>+nt.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:zt,hz:Jt,res:ft?[ft.width,ft.height]:null},notes:c.uNoteN.value,pop:O,popLvl:+c.uPop.value.toFixed(2),lyric:R,segs:S?S.segs.length:0,board:S?S.segs.map(nt=>[+nt.t0.toFixed(2),nt.type,nt.cam]):null}}function pt(){ft&&(ft.dispose(),ft=null),u.dispose(),p.dispose(),h.dispose(),d.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),fe&&(fe.material.map&&fe.material.map.dispose(),fe.material.dispose(),t.remove(fe),fe=null);for(let et of o)et.mat.dispose()}return{add:g,finalize:w,setSong:N,setInfo:C,setLine:xt,setSeat:St,setLevel:it,level:mt,setChartMode:Ft,currentSeg:$,update:W,render:X,state:Dt,dispose:pt,MODE_NAME:u2}}function ko(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var p2=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),m2=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function em(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,a=null,o=null,l={tex:{value:e},g:{value:new sn(1,1,0,0)},n:{value:new sn(0,0,0,0)},s:{value:new K(n,s,t?1:0)},t:{value:new sn(99,4,0,0)}};function c(){o||([r,a]=ko(n,s),o=new gn(r),o.anisotropy=4,l.tex.value=o)}function u(d){let m=d.trim().split(/\s+/).filter(Boolean),y=Array.from(m.join("")),v=y.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(x=>Array.from(x).length))<=11)return m.map(x=>Array.from(x));let M=v<=7?1:v<=16?2:v<=27?3:4,T=Math.ceil(v/M),f=[];for(let x=0;x<v;x+=T)f.push(y.slice(x,x+T));return f}if(v<=12||m.length<2&&v<=16)return[y];let g=Math.ceil(v/2),w=0,S=1e9;for(let M=0;M<m.length-1;M++)w+=Array.from(m[M]).length,Math.abs(w-v/2)<S&&(S=Math.abs(w-v/2),g=w);return S>v*.25&&(g=Math.ceil(v/2)),[y.slice(0,g),y.slice(g)]}function p(d,m,y){c(),a.clearRect(0,0,n,s);let v=u(d).slice(0,4),g=v.reduce((f,x)=>f+x.length,0),w=Math.max(1,...v.map(f=>f.length)),S,M,T;if(t?(S=Math.min(s*.8/w,n*.9/(v.length*1.16),n*.42),M=S*1.16,T=s*.06):(S=Math.min(s*.66/v.length/1.1,n*.94/w),M=S*1.1,T=Math.max(s*.04,(s*.8-v.length*M)/2+(M-S)/2)),a.textAlign="center",a.textBaseline="middle",a.font=`800 ${Math.round(S*.86)}px ${gr}`,a.fillStyle="#fff",v.forEach((f,x)=>f.forEach((_,N)=>{let C,L;t?(C=n/2+(v.length-1)/2*M-x*M,L=T+(N+.5)*S):(C=(n-f.length*S)/2+(N+.5)*S,L=T+x*M+S/2),a.save(),a.translate(C,L),t&&p2.has(_)&&a.rotate(Math.PI/2),t&&m2.has(_)&&a.translate(S*.3,-S*.3),a.fillText(_,0,S*.04),a.restore()})),m){let f=Math.round(t?n*.06:s*.11);for(;a.font=`700 ${f}px ${gr}`,!(a.measureText(m).width<=n*.92||f<=14);)f-=2;a.fillStyle="rgba(226,232,240,.92)",a.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(S,M,T,v.length),l.n.value.set(v[0]?v[0].length:0,v[1]?v[1].length:0,v[2]?v[2].length:0,v[3]?v[3].length:0),l.t.value.z=y,l.t.value.w=g,o.needsUpdate=!0}function h(){o&&(o.dispose(),o=null)}return{u:l,draw:p,dispose:h}}function g2(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=ko(1024,256),r=new gn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let u=150;for(;s.font=`900 ${u}px ${gr}`,!(s.measureText(l).width<=1024*.94||u<=40);)u-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=u*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${gr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{tex:r,draw:a,dispose:o}}function v2(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=ko(640,200),r=new gn(n),r.colorSpace=Qe,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let u=40;s.beginPath(),s.moveTo(u,8),s.arcTo(632,8,632,192,u),s.arcTo(632,192,8,192,u),s.arcTo(8,192,8,8,u),s.arcTo(8,8,632,8,u),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${gr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${gr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{draw:a,ready:()=>!!r,asp:640/200,dispose:o}}function x2(){let[t,e]=ko(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,a,o=78)=>{e.font=`${o}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,a*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${gr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new gn(t);return s.colorSpace=Qe,s}function y2(){let[i,t]=ko(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new gn(i);return n.colorSpace=Qe,n}var _2=`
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
  }`,M2=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vD;
  uniform vec3 uPal[8], uC1, uC2, uC3, uStageCol;
  uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK, uWarmHeat, uStrobeK, uBlackout, uHdr;
  uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${Eu}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${Eu}; i++) {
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
  }`;var b2=()=>{};function im(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new De(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let h=0;h<n;h++)r[h]=h;s.setAttribute("aSeed",new $e(r,1));let a=new Te({uniforms:{...i},transparent:!0,depthWrite:!1,blending:Mn,side:qe,vertexShader:`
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
      }`}),o=new mn(s,a,Math.max(1,n));o.count=n;let l=new Pe,c=new K,u=new Rn,p=new K;for(let h=0;h<n;h++){let d=e[h];l.compose(c.set(d.x,d.y,d.z),u,p.set(d.sx,d.sy,1)),o.setMatrixAt(h,l)}return o.instanceMatrix.needsUpdate=!0,o.renderOrder=3,o.frustumCulled=!1,o.raycast=b2,o}function sm(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var S2=["truss","pod","mh","up","back","boom","follow"],Hf={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},Gf={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},qs={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},w2={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},rm={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},Ho=32,T2=new Kt("#ffeed6"),Go=new Kt("#f2f6ff"),Cu=()=>{},am=(i,t,e)=>Math.min(e,Math.max(t,i));function om(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let a=[],o=[];for(let b of S2){let G=e[b]||0;for(let ct=0;ct<G;ct++){let Q=a.length,Pt=b!=="follow"?o.length:-1;Pt>=0&&o.push(Q),a.push({position:new K,dir:new K(0,b==="truss"||b==="pod"?-1:1,0),userData:{kind:b,i:ct,n:G,x:G>1?ct/(G-1)*2-1:0,side:ct%2?1:-1,ph:ct*1.7,col:ct%3,idx:Q,lensIdx:Pt}})}}let l=a.length,c=o.length,u={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uPrism:{value:0},uFloorY:{value:0}},p=new hn(1,1,1,24,1,!0);p.translate(0,-.5,0);let h=new Float32Array(l*4),d=new Float32Array(l*3),m=new Float32Array(l*2),y=new Float32Array(l*3);a.forEach(({userData:{kind:b,ph:G,side:ct}},Q)=>{h.set([qs[b][0],qs[b][1]*n,Hf[b]*n,Gf[b]],Q*4),y.set([rm[b][0],rm[b][1],G*ct],Q*3),m[Q*2]=Hf[b]*n});let v=new $e(d,3),g=new $e(m,2);p.setAttribute("aGeom",new $e(h,4)),p.setAttribute("aGobo",new $e(y,3)),p.setAttribute("aCol",v),p.setAttribute("aDyn",g);let w=new Te({uniforms:{...t,...u},...mi,side:Gn,vertexShader:`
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
      }`}),S=new mn(p,w,Math.max(1,l));S.count=l,S.frustumCulled=!1,S.raycast=Cu,l>0&&i.add(S);let M=new hn(.18,.24,.52,8);M.translate(0,.24,0);let T=new Dn({color:"#151923",metalness:.72,roughness:.36}),f=new mn(M,T,Math.max(1,c));f.count=c,f.frustumCulled=!1,f.raycast=Cu,c>0&&i.add(f);let x=new De(1,1),_=new Float32Array(Math.max(1,c)*3),N=new Float32Array(Math.max(1,c)*4),C=new $e(_,3),L=new $e(N,4);x.setAttribute("aCol",C),x.setAttribute("aDir",L);let k=new Te({uniforms:{...t,...u},...mi,vertexShader:`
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
      ${jn}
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
      }`}),H=new mn(x,k,Math.max(1,c));H.count=c,H.renderOrder=3,H.frustumCulled=!1,H.raycast=Cu,c>0&&i.add(H);let R=new De(2,2),B=new Float32Array(Ho*4),z=new Float32Array(Ho*3),Z=new $e(B,4),gt=new $e(z,3);R.setAttribute("aCol",Z),R.setAttribute("aGobo",gt);let rt=new Te({uniforms:{...t,...u},...mi,side:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),O=new mn(R,rt,Ho);O.count=0,O.visible=!1,O.frustumCulled=!1,O.raycast=Cu,i.add(O);let I=new K,_t=new K,xt=new Pe,j=new Rn,st=new Rn,ft=new K(1,1,1),Lt=new K(0,-1,0),q=new K,Ht=new K,re=new K,zt=new K,Jt=new K(0,1,0);function Wt(){let b=Math.sqrt(n);o.forEach((G,ct)=>{let Q=a[G],Pt=w2[Q.userData.kind]*b;I.copy(Q.position),(Q.userData.kind==="truss"||Q.userData.kind==="pod")&&(I.y-=.26),H.setMatrixAt(ct,xt.compose(I,st,_t.set(Pt,Pt,Pt)))}),H.instanceMatrix.needsUpdate=!0}let Ut=new Kt("#02b4f5"),Gt=new Kt("#ff2e7e"),oe=Ut.clone(),ce=Gt.clone(),jt=Go.clone(),ee="",$t=!0,me="",ie={};function _e(b){let G=new Kt(b);return G.getHSL(ie),ie.s>.3&&ie.l<.93?G.setHSL(ie.h,Math.min(1,ie.s*1.25),am(ie.l,.42,.54)):G}function J(b){let G=(b&&b.length?b:["#02b4f5"]).map(_e),ct=Pt=>Pt.getHSL(ie).s>.3&&ie.l>.12&&ie.l<.93;Ut=G.find(ct)||G[0];let Q=G.find(Pt=>ct(Pt)&&Math.abs(Pt.r-Ut.r)+Math.abs(Pt.g-Ut.g)+Math.abs(Pt.b-Ut.b)>.24);Q?Gt=Q:(Ut.getHSL(ie),Gt=new Kt().setHSL((ie.h+.09)%1,.95,.56)),me||(oe.copy(Ut),ce.copy(Gt),jt.copy(Go),$t=!0)}function Me(b,G){let ct=b?`${b}|${G||""}`:"";ct!==me&&(me=ct,b?(oe.copy(_e(b)),ce.copy(G?_e(G):Go),jt.copy(G?new Kt(G):Go)):(oe.copy(Ut),ce.copy(Gt),jt.copy(Go)),$t=!0)}function ge(b){if(!(!$t&&b===ee)){ee=b,$t=!1;for(let G=0;G<l;G++){let{kind:ct,i:Q,x:Pt,lensIdx:Ot}=a[G].userData,Mt=oe;ct==="follow"?Mt=T2:ct==="back"?Mt=Q%2&&b!=="primary"?jt:oe:b==="whiteAccent"?Mt=ct==="mh"||ct==="pod"&&Q%2===1||ct==="truss"&&Q%4===1?jt:oe:b==="splitLR"?Mt=Pt<0?oe:ce:b==="dual"&&(Mt=ct==="mh"||ct==="boom"||ct==="pod"?ce:oe),d.set([Mt.r,Mt.g,Mt.b],G*3),Ot>=0&&_.set([Mt.r,Mt.g,Mt.b],Ot*3)}v.needsUpdate=C.needsUpdate=!0}}function fe(b,G,ct,Q,Pt,Ot){let{kind:Mt,i:Rt,x:Ft,side:W,ph:It}=G.userData,V=r?0:Math.sin(Pt.swing*Math.PI*.5+It)*.045;if(Mt==="truss"||Mt==="pod"){let $=Mt==="pod",it=0,mt=$?.28:.16;if(ct==="apex"){b.set(-Ft*.35,-.78,.52).normalize();return}ct==="curtain"||ct==="standby"?(it=$?Ft*.12:0,mt=$?.24:.16):ct==="razor"?(it=W*(Rt%3===0?.76:.34),mt=$?.42:Rt%2?.52:.24):ct==="lattice"?(it=W*($?1.08:1.26)+Ft*.12,mt=($?.62:.56)+.08*Math.sin(Q*1.1+It)):ct==="xcross"?(it=W*($?.92:1.18),mt=$?.56:.52):ct==="chase"?(it=W*.55,mt=Rt%2?.66:.24):ct==="fanout"?(it=Ft*($?1.05:.88),mt=($?.88:.8)+.12*Math.sin(Q*1.3+It)):ct==="wave"?(it=.4*Math.sin(Q*.85+Ft*2.2),mt=.56+.38*Math.sin(Q+Ft*2.4+($?1.2:0))):(it=.85*Math.sin(Q*1.9+It),mt=.58+.42*Math.sin(Q*1.15+It*.85)),it+=V,b.set(Math.sin(it)*Math.sin(mt),-Math.cos(mt),Math.cos(it)*Math.sin(mt));return}if(Mt==="boom"){let $=Math.floor(Rt/2),it=.04-$*.1,mt=.12;if(ct==="razor")it=$%2?.14:-.18,mt=.28;else if(ct==="lattice")it=-.22+$*.18,mt=.68+.22*Math.sin(Q*1.15+$);else if(ct==="xcross")it=$%2?.32:-.18;else if(ct==="chase")it=-.22+$*.24;else if(ct==="fanout")it=.18+$*.11,mt=.95;else if(ct==="wave")it=.16*Math.sin(Q+$*1.1);else if(ct==="apex"){b.subVectors(Ot,G.position).normalize();return}else ct==="ballyhoo"&&(it=.32*Math.sin(Q*1.7+It),mt=.38+.42*Math.sin(Q*1.2+$));b.set(-W,it+V,mt).normalize();return}let P=Mt==="back",U=Mt==="up",X=0,dt=P?.48:U?.28:.26;if(ct==="apex"){let $=Ht.set(Ot.x,Ot.y+(Mt==="mh"?9:6),Math.max(Ot.z+8,G.position.z+4));b.subVectors($,G.position).normalize();return}ct==="curtain"||ct==="standby"?X=P?Ft*.22:U?Ft*.08:Ft*.12:ct==="razor"?(X=(Rt%3===0?0:W*(P?.34:.46))+Ft*.08,dt+=Rt%2?.14:.05):ct==="lattice"?(X=W*(P?.52:.66)+Ft*.14,dt+=.18+.08*Math.sin(Q*1.2+It)):ct==="xcross"?(X=W*(P?.38:.54),dt+=.1):ct==="chase"?(X=W*(P?.22:.34)+Ft*.14,dt+=.14):ct==="fanout"?(X=Ft*(P?.68:.86),dt+=(P?.24:.44)+.08*Math.sin(Q*1.3+It)):ct==="wave"?(X=.3*Math.sin(Q+Ft*2.8),dt+=.16+.16*Math.sin(Q*.75+Ft)):(X=W*(.24+.46*(.5+.5*Math.sin(Q*1.65+Math.floor(Rt/2)*.7)))+Ft*.2,dt+=.28+.32*Math.sin(Q*1.15+It)),X+=V,b.set(Math.sin(X),Math.cos(X)*Math.cos(dt),Math.sin(dt)).normalize()}let Vt=0;function St(b,G,ct,Q){for(let Pt of Q){let Ot=(b.y-Pt.y)/-G.y,Mt=b.x+G.x*Ot,Rt=b.z+G.z*Ot;if(Ot>0&&Mt>Pt.x0&&Mt<Pt.x1&&Rt>Pt.z0&&Rt<Pt.z1)return Vt=Pt.y,Ot}return Vt=ct,(b.y-ct)/-G.y}function Xt(b,G,ct,Q,Pt,Ot,Mt,Rt,Ft,W=!1){let It=Math.min(4.2,1/Math.max(.24,Math.abs(Pt.y)));re.set(Pt.x,0,Pt.z),re.lengthSq()<1e-4&&re.set(1,0,0),re.normalize(),zt.crossVectors(Jt,re),xt.makeBasis(re.multiplyScalar(Ot*It),zt.multiplyScalar(Ot),Jt),xt.setPosition(G,ct+(W?-.18-b*.002:.035+b*.0012),Q),O.setMatrixAt(b,xt),B.set([d[Mt],d[Mt+1],d[Mt+2],Rt],b*4),z.set([y[Ft],y[Ft+1],y[Ft+2]],b*3)}function Qt(b,{light:G,dt:ct=.016,floorY:Q=0,decks:Pt=[],apex:Ot,follow:Mt,roofY:Rt=null,roofBounds:Ft=null}){u.uSpread.value=G.beamSpread,u.uGobo.value=G.goboDepth,u.uSpin.value=G.spinPhase,u.uPrism.value=G.prism||0,u.uFloorY.value=Q,Me(G.c1||null,G.c2||null),ge(G.colorMode);let W=G.preset==="ballyhoo"||G.preset==="razor"||G.preset==="lattice",It=r?1:1-Math.exp(-ct/(W?.1:.26)),V=b.hit||0,P=Math.floor(b.swing*(G.preset==="ballyhoo"?2:1)),U=G.phaser||0,X=G.preset==="ballyhoo"?.85:.5,dt=G.sparse>0?.3:.44,$=s>=2?18:s>=1?8:0,it=Rt&&s>=1?s>=2?14:6:0,mt=0,Dt=0,pt=0;for(let et=0;et<l;et++){let yt=a[et],{kind:nt,i:Nt,x:ut,lensIdx:at}=yt.userData,Et=Hf[nt]*n,vt=G[nt]!=null?G[nt]:G.truss,tt=Et,lt=vt*(nt==="follow"||nt==="back"?.88+V*.18:.78+V*.55);if(G.sparse>0&&(nt==="mh"||nt==="up"||nt==="truss"||nt==="pod")){let qt=((P>>1)+Nt)%3,Zt=Math.abs(ut),Yt=((b.swing*X-Zt*1.1)%1+1)%1,te=Yt<dt?Math.sin(Yt/dt*Math.PI):0,de=qt===0?1.15+.35*te*U:1-G.sparse*(.94-.38*te*U);lt*=de}else if(U>.05&&(nt==="mh"||nt==="up"||nt==="truss"||nt==="pod"||nt==="boom")){let qt=Math.abs(ut),Zt=((b.swing*X-qt*1.15)%1+1)%1,Yt=Zt<dt?Math.sin(Zt/dt*Math.PI):0,te=1-U*.56+U*.96*Yt;if(G.chase){let de=(P+(nt==="boom"?Nt>>1:Nt)&1)===0;te*=G.preset==="chase"?de?1.2:.14:de?1.1:.62}lt*=te}else if(G.chase&&(nt==="mh"||nt==="up"||nt==="truss"||nt==="pod"||nt==="boom")){let qt=(P+(nt==="boom"?Nt>>1:Nt)&1)===0;lt*=G.preset==="chase"?qt?1.25:.08:qt?1.12:.52}nt==="follow"?(Mt(yt,b,Ht),yt.dir.subVectors(Ht,yt.position),tt=yt.dir.length()*1.12,yt.dir.normalize()):(fe(q,yt,G.preset,G.sweep,b,Ot),yt.dir.lerp(q,It),yt.dir.lengthSq()<1e-6&&yt.dir.copy(q),yt.dir.normalize());let kt=yt.dir;if(kt.y<-.08&&lt>.004){let qt=St(yt.position,kt,Q,Pt);if(nt!=="follow"&&(tt=Math.min(Et*1.55,qt*1.24)),Dt<$&&mt<Ho&&qt<Et*1.55&&!(yt.userData.n>$&&Nt%2)){let Zt=qs[nt][0]+(qs[nt][1]*n*G.beamSpread-qs[nt][0])*qt/Et,Yt=lt*Gf[nt]*1.35*(.38+.62*-kt.y)/(.55+.38*Zt/2);Xt(mt,yt.position.x+kt.x*qt,Vt,yt.position.z+kt.z*qt,kt,Zt,et*3,Yt,et*3,!1),mt++,Dt++}}else if(Rt&&kt.y>.18&&lt>.08&&(nt==="mh"||nt==="up"||nt==="back")){let qt=Rt(yt.position.x,yt.position.z),Zt=(qt-yt.position.y)/kt.y;if(Zt>4&&Zt<Et*2.4){let Yt=yt.position.x+kt.x*Zt,te=yt.position.z+kt.z*Zt;if(qt=Rt(Yt,te),Zt=(qt-yt.position.y)/kt.y,Yt=yt.position.x+kt.x*Zt,te=yt.position.z+kt.z*Zt,(!Ft||(Ft.r?Math.hypot(Yt-(Ft.cx||0),te-(Ft.cz||0))<Ft.r:Math.abs(Yt)<Ft.x&&Math.abs(te)<Ft.z))&&Zt>4&&Zt<Et*2.4&&(tt=Math.min(tt,Zt*1.06),pt<it&&mt<Ho&&(Nt%2===0||s>=2))){let Se=Math.min(6.5*n,Math.max(1.2,(qs[nt][0]+(qs[nt][1]*n*G.beamSpread-qs[nt][0])*Zt/Et)*1.35)),we=lt*Gf[nt]*.68*(.3+.7*kt.y)*Math.max(.2,1-Zt/(Et*2.6));Xt(mt,Yt,qt,te,kt,Se,et*3,we,et*3,!0),mt++,pt++}}}j.setFromUnitVectors(Lt,kt),S.setMatrixAt(et,xt.compose(yt.position,j,ft)),m[et*2]=tt,m[et*2+1]=lt,at>=0&&(N.set([kt.x,kt.y,kt.z,lt],at*4),f.setMatrixAt(at,xt.compose(yt.position,j,ft)))}S.instanceMatrix.needsUpdate=g.needsUpdate=L.needsUpdate=!0,c>0&&(f.instanceMatrix.needsUpdate=!0),O.count=mt,O.visible=mt>0,mt&&(O.instanceMatrix.needsUpdate=Z.needsUpdate=gt.needsUpdate=!0)}function D(b){s=am(b,0,2),u.uTier.value=s,s||(O.visible=!1)}return{beams:a,beamMesh:S,headMesh:f,lensMesh:H,poolMesh:O,placeLenses:Wt,setColors:J,setTier:D,update:Qt,state:()=>({beams:l,pools:O.visible?O.count:0,tier:s})}}var Ru=()=>{},A2=`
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
  }`,E2=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr, uReduce;
  ${jn}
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
  }`,C2=`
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
  }`,R2=`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${jn}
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
  }`,lm=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,P2=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2, uLaserCol; uniform float uI, uTime, uHdr, uLaserMix, uReduce;
  ${jn}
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
  }`,I2=`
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
  }`;function L2({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),a=Math.max(0,r-s),o=1/0,l=0,c=!1;for(let M=0;M<t.length;M++){let T=t[M];if(T.kind!=="floor")continue;c=!0,T.z<o&&(o=T.z);let f=Math.max(-a,Math.min(a,T.z)),x=Math.hypot(T.x,T.z-f);x>l&&(l=x)}c||(l=s*.84,o=e+5);let u=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),p=Math.min(o-2.2,(e+o)/2),h=Math.max(0,-a-p),d=Math.sqrt(Math.max(1,u*u-h*h)),m=Math.asin(Math.min(.95,h/u)),y=[],v=(M,T,f,x,_,N)=>{for(let C=0;C<N;C++){let L=x+(_-x)*(C/N);y.push([M+Math.cos(L)*f,T+Math.sin(L)*f])}};for(let M=0;M<24;M++)y.push([-d+2*d*M/24,p]);m>.01&&v(0,-a,u,-m,0,10);for(let M=0;M<24;M++)y.push([u,-a+2*a*M/24]);v(0,a,u,0,Math.PI,48);for(let M=0;M<24;M++)y.push([-u,a-2*a*M/24]);m>.01&&v(0,-a,u,Math.PI,Math.PI+m,10);let g=[0];for(let M=0;M<y.length;M++){let T=y[M],f=y[(M+1)%y.length];g.push(g[M]+Math.hypot(f[0]-T[0],f[1]-T[1]))}let w=g[y.length]||1;function S(M){let T=(M%1+1)%1*w,f=0,x=y.length;for(;x-f>1;){let k=f+x>>1;g[k]<=T?f=k:x=k}let _=y[f],N=y[(f+1)%y.length],C=g[f+1]-g[f]||1,L=(T-g[f])/C;return{x:_[0]+(N[0]-_[0])*L,z:_[1]+(N[1]-_[1])*L,yaw:Math.atan2(N[0]-_[0],N[1]-_[1])}}return{rx:u,zFront:p,total:w,at:S}}function D2({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(a){let o=a*Math.PI*2;return{x:Math.sin(o)*n,y:22+Math.sin(o*2)*1.8,z:r-Math.cos(o)*s}}}}function cm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:a,trussY:o,zBack:l,venue:c,seats:u=[],fxCfg:p={},roofY:h=null,roofBounds:d=null,mobile:m=!1,reduce:y=!1,silhouetteTex:v,glowTex:g}){let w=p||{},S=new Sn;i.add(S);let M=new dn,T=null,f=0;if(w.splitScreen&&s){let{sc:Wt,pos:Ut}=s,Gt=Wt.w/2+.15,oe=new Dn({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),ce=new en({color:"#5fd4ff",transparent:!0,opacity:.8,blending:Mn}),jt=ee=>{let $t=new Sn,me=new he(new He(Gt,Wt.h+.2,.14),oe);$t.add(me);let ie=new he(new De(.18,Wt.h),ce);return ie.position.set(-ee*(Gt/2-.09),0,.09),$t.add(ie),$t.position.set(Ut.x+ee*(Gt/2),Ut.y,Ut.z+.12),t.add($t),{g:$t,side:ee,x0:Ut.x+ee*(Gt/2),travel:Gt+1.4}};T={list:[jt(-1),jt(1)],seamMat:ce,doorMat:oe}}let x={uWater:{value:0}},_=null,N=!1,C=0,L=0;function k(){if(N||!w.water)return;N=!0;let Wt=new Te({uniforms:{...e,...x},transparent:!0,depthWrite:!1,blending:Mn,side:qe,vertexShader:A2,fragmentShader:E2}),Ut=new De(1,1);Ut.translate(0,.5,0);let Gt=m?4:6;_=new mn(Ut,Wt,Gt);for(let oe=0;oe<Gt;oe++){let ce=(oe+.5)/Gt-.5;M.position.set(ce*(n.w*.78),n.h,a-.45),M.rotation.set(0,0,0),M.scale.set(2.8,12.5,1),M.updateMatrix(),_.setMatrixAt(oe,M.matrix)}_.instanceMatrix.needsUpdate=!0,_.visible=!1,_.frustumCulled=!1,_.raycast=Ru,S.add(_)}let H={uI:{value:0},uLaserCol:{value:new Kt("#dceeff")},uLaserMix:{value:0}},R=null,B=null,z=null,Z=[],gt=!1;function rt(){if(gt||!w.lasers)return;gt=!0;let Wt=m?16:24,Ut=new hn(.04,.22,140,6,1,!0);Ut.translate(0,-70,0);let Gt=new Float32Array(Wt);for(let ee=0;ee<Wt;ee++){let $t=ee/(Wt-1)*2-1;Gt[ee]=ee%2?1:0,Z.push({k:$t,x:$t*(n.w*.48),y:o-.15,z:r.z+1.5})}Ut.setAttribute("aAlt",new $e(Gt,1));let oe=new Te({uniforms:{...e,...H},...mi,side:qe,vertexShader:C2,fragmentShader:R2});R=new mn(Ut,oe,Wt),R.visible=!1,R.frustumCulled=!1,R.raycast=Ru,S.add(R);let ce=new De(110,125);ce.translate(0,62.5,0),ce.setAttribute("aAlt",new $e(new Float32Array([0,.5,1]),1));let jt=new Te({uniforms:{...e,...H},...mi,side:qe,vertexShader:lm,fragmentShader:P2});if(B=new mn(ce,jt,3),B.visible=!1,B.frustumCulled=!1,B.raycast=Ru,S.add(B),h){let ee=new De(2.6,2.6);ee.rotateX(Math.PI/2),ee.setAttribute("aAlt",new $e(Gt.slice(),1));let $t=new Te({uniforms:{...e,...H},...mi,side:qe,vertexShader:lm,fragmentShader:I2});z=new mn(ee,$t,Wt),z.visible=!1,z.frustumCulled=!1,z.raycast=Ru,S.add(z)}}let O=null,I=!1,_t=!1,xt=0,j=null,st=null,ft=null,Lt=null,q=w.roam||"";function Ht(){if(!(I||!q)){if(I=!0,q==="balloon"){O=new Sn,st=new Dn({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Wt=new he(new mo(4.2,20,14),st);Wt.position.y=6.2,O.add(Wt),j=new Di(new Si({map:g,color:"#5fd4ff",transparent:!0,opacity:.5,blending:Mn,depthWrite:!1})),j.scale.set(14,14,1),j.position.y=6.2,O.add(j);let Ut=new en({color:"#cbd5e1"});for(let[ce,jt]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let ee=new he(new hn(.03,.03,3.2,4),Ut);ee.position.set(ce,2.5,jt),O.add(ee)}let Gt=new he(new He(2.1,1.1,2.1),new Dn({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));Gt.position.y=.55,O.add(Gt);let oe=new Di(new Si({map:v,transparent:!0,depthWrite:!1}));oe.scale.set(1.25,2.1,1),oe.position.set(0,1.55,0),O.add(oe),O.visible=!1,i.add(O)}else if(q==="cart"){ft=L2({venue:c,seats:u,front:a,zBack:l}),O=new Sn,st=new Dn({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Wt=new he(new He(2.2,1.4,3.4),st);Wt.position.y=.7,O.add(Wt);let Ut=new he(new He(2.35,.16,3.55),new en({color:"#7dd3fc"}));Ut.position.y=1.42,O.add(Ut),j=new Di(new Si({map:g,color:"#5fd4ff",transparent:!0,opacity:.45,blending:Mn,depthWrite:!1})),j.scale.set(8,8,1),j.position.y=2.4,O.add(j);let Gt=new Di(new Si({map:v,transparent:!0,depthWrite:!1}));Gt.scale.set(1.25,2.1,1),Gt.position.set(0,2.45,0),O.add(Gt),O.visible=!1,i.add(O)}}}function re(Wt){if(O){if(q==="balloon"){Lt=Lt||D2({venue:c,front:a,zBack:l});let Ut=Lt.at(Wt);O.position.set(Ut.x,Ut.y,Ut.z)}else if(q==="cart"&&ft){let Ut=ft.at(Wt);O.position.set(Ut.x,.05,Ut.z),O.rotation.y=Ut.yaw}}}function zt(Wt){return q?(_t=!!Wt,_t&&(Ht(),re(xt)),_t):!1}function Jt(Wt,Ut,Gt,oe,ce=1,jt=null){if(T){f+=((Ut?1:0)-f)*Math.min(1,Wt*(y?40:1.8));let me=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;T.list.forEach(ie=>{ie.g.position.x=ie.x0+ie.side*ie.travel*me,ie.g.visible=f<.995}),T.seamMat.color.copy(e.uC1.value),T.seamMat.opacity=(1-me)*(.45+.45*(1-oe))}let ee=Ut||oe<.98;if(w.water&&(ee||C>.02)){k(),ee&&e.uFireK.value>.1&&(L=Math.max(L,2.4)),L>0&&(L=Math.max(0,L-Wt));let $t=ee&&Gt?Math.max(e.uFireK.value,L>0?Math.min(1,L*.8):0,Gt.raise>.65?(Gt.raise-.55)*1.6:0):0;C+=($t-C)*Math.min(1,Wt*($t>C?7:2.6)),x.uWater.value=C,_&&(_.visible=C>.02)}if(w.lasers&&(ee||gt)){ee&&rt();let $t=ee&&Gt,me=Gt&&Gt.t||0,ie=Gt&&Gt.hit||0,_e=Gt&&Gt.raise||0,J=e.uFireK.value,Me=$t?wn.clamp(.24+ie*.36+_e*.36+J*.45,0,1)*ce:0;if(R){let ge=Me>.04;if(R.visible=ge,B&&(B.visible=ge),z&&(z.visible=ge),H.uI.value=Me,jt&&jt.laserCol?(H.uLaserCol.value.set(jt.laserCol),H.uLaserMix.value=1):H.uLaserMix.value=0,ge){let fe=!!(jt&&jt.preset==="lattice");M.scale.set(1,1,1);for(let Vt=0;Vt<Z.length;Vt++){let St=Z[Vt],Xt=y?0:Math.sin(me*(fe?1.15:.95)+St.k*2.2)*(fe?.16:.32),Qt=Vt%2?1:-1,D=fe?-Math.PI*.61-Vt%3*.085-Math.cos((y?0:me*.7)+Vt)*.06:-Math.PI*.68-Math.cos((y?0:me*.58)+Math.abs(St.k)*1.6)*.16,b=fe?Qt*(.72+Math.abs(St.k)*.34)+Xt:St.k*.58+Xt,G=fe?Qt*.52+St.k*.18:St.k*.4;if(M.position.set(St.x,St.y,St.z),M.rotation.set(D,b,G),M.updateMatrix(),R.setMatrixAt(Vt,M.matrix),z&&h){let ct=-M.matrix.elements[4],Q=-M.matrix.elements[5],Pt=-M.matrix.elements[6],Ot=!1;if(Q>.08){let Mt=h(St.x,St.z+35),Rt=Math.min(130,Math.max(10,(Mt-St.y)/Q)),Ft=St.x+ct*Rt,W=St.z+Pt*Rt;Mt=h(Ft,W),Rt=Math.min(130,Math.max(10,(Mt-St.y)/Q)),Ft=St.x+ct*Rt,W=St.z+Pt*Rt,(!d||(d.r?Math.hypot(Ft-(d.cx||0),W-(d.cz||0))<d.r:Math.abs(Ft)<d.x&&Math.abs(W)<d.z))&&(M.position.set(Ft,h(Ft,W)-.25,W),M.rotation.set(0,0,0),M.scale.setScalar(1+ie*.5),M.updateMatrix(),z.setMatrixAt(Vt,M.matrix),Ot=!0)}Ot||(M.position.set(0,-999,0),M.scale.setScalar(0),M.updateMatrix(),z.setMatrixAt(Vt,M.matrix)),M.scale.set(1,1,1)}}if(R.instanceMatrix.needsUpdate=!0,z&&(z.instanceMatrix.needsUpdate=!0),B){let Vt=y?0:me;for(let St=0;St<3;St++){let Xt=St-1;M.position.set(Xt*(n.w*.22),o-.3,r.z+1.8),M.rotation.set(Math.PI*.41+Math.sin(Vt*.52+St*2.1)*.09,Xt*.24+Math.cos(Vt*.38+St)*.14,Math.sin(Vt*.45+St*1.7)*.18),M.scale.set(1,1,1),M.updateMatrix(),B.setMatrixAt(St,M.matrix)}B.instanceMatrix.needsUpdate=!0}}}}if(q&&(_t||I)){let $t=_t&&ee;if($t&&Ht(),O&&(O.visible=$t,$t)){y||(xt=(xt+Wt/46)%1),re(xt);let me=e.uC1.value;st&&st.emissive.copy(me),j&&j.material.color.copy(me)}}}return{update:Jt,setRoam:zt,triggerWater(){w.water&&(k(),L=2.4)},isRoam:()=>_t&&!!q,roamKind:()=>q,state:()=>({doors:T?+f.toFixed(2):null,water:w.water?+C.toFixed(2):null,lasers:R&&R.visible?Z.length:0,roam:_t&&q?q:null})}}var N2=`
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
  }`,U2=`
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
  }`,um=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,F2=`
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
  }`,O2=`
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
  }`,B2=`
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
  }`,z2=`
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
  }`,k2=`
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
  }`,H2=`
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
  }`;function hm({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:a,venue:o,towers:l=[],backHaze:c=null,mobile:u=!1,reduce:p=!1,glowTex:h}){let d=u?180:380,m=u?140:280,y=!1,v=null,g=null,w=null,S=[],M=null,T=null,f=null,x=null,_=null,N=null,C=null,L=null,k=null,H=null,R=u?1:2,B=99,z=0,Z=-99,gt=new Kt,rt=new Kt("#ffffff");function O(){y&&(v.visible=!p&&R>=1,g.setDrawRange(0,R>=2?d:Math.round(d*.55)),S[0].visible=R>=1,S[1].visible=R>=2,R<1&&N&&(N.visible=!1),M.instanceCount=R>=2?m:Math.round(m*.6))}function I(){if(y)return;y=!0;let st=new Sn;i.add(st);let ft=o.floor.w,Lt=Math.min(95,Math.abs(a-s)+18),q=Math.max(16,r+4);g=new pn;let Ht=new Float32Array(d*3),re=new Float32Array(d*3),zt=1337,Jt=()=>(zt=zt*16807%2147483647)/2147483647;for(let Q=0;Q<d;Q++)Ht[Q*3]=(Jt()-.5)*ft*1.15,Ht[Q*3+1]=Jt()*q,Ht[Q*3+2]=s-6+Jt()*Lt,re[Q*3]=Jt(),re[Q*3+1]=Jt(),re[Q*3+2]=Jt();g.setAttribute("position",new On(Ht,3)),g.setAttribute("aSeed",new On(re,3)),w={uPR:{value:1},uSpan:{value:[ft,q]}};let Wt=new Te({uniforms:{...e,...w},transparent:!0,depthWrite:!1,blending:Mn,vertexShader:N2,fragmentShader:U2});v=new cr(g,Wt),v.frustumCulled=!1,v.layers.set(2),st.add(v);let Ut=Math.min(ft*.95,n.w*1.85),Gt=Math.min(36,Math.max(20,Lt*.42)),oe=new De(Ut,Gt);for(let Q=0;Q<2;Q++){let Pt=new Te({uniforms:{...e,uLayer:{value:Q}},transparent:!0,depthWrite:!1,blending:Mn,side:qe,vertexShader:um,fragmentShader:F2}),Ot=new he(oe,Pt);Ot.rotation.x=-Math.PI/2,Ot.position.set(0,n.h+.35+Q*1.75,s+Gt*.32-4),Ot.layers.set(2),st.add(Ot),S.push(Ot)}let ce=new De(1,1,1,6);M=new Ni,M.index=ce.index,M.attributes.position=ce.attributes.position;let jt=new Float32Array(m*3),ee=new Float32Array(m*3),$t=new Float32Array(m*4);for(let Q=0;Q<m;Q++){let Pt=Q%4-1.5;jt[Q*3]=Pt*(n.w*.24)+(Jt()-.5)*1.4,jt[Q*3+1]=n.h+.3,jt[Q*3+2]=s-.3,ee[Q*3]=Pt*3.8+(Jt()-.5)*14,ee[Q*3+1]=14+Jt()*13,ee[Q*3+2]=9+Jt()*24,$t[Q*4]=Jt()*Math.PI*2,$t[Q*4+1]=3.2+Jt()*5.5,$t[Q*4+2]=Jt(),$t[Q*4+3]=Jt()*.28}M.setAttribute("aOrigin",new $e(jt,3)),M.setAttribute("aVel",new $e(ee,3)),M.setAttribute("aMisc",new $e($t,4)),M.instanceCount=m,T={uAge:{value:99}};let me=new Te({uniforms:{...e,...T},transparent:!0,depthWrite:!1,side:qe,vertexShader:O2,fragmentShader:B2});f=new he(M,me),f.frustumCulled=!1,f.visible=!1,st.add(f);let ie=u?6:8,_e=u?3:5,J=ie+_e+l.length,Me=new De(2,2),ge=new Ni;ge.index=Me.index,ge.attributes.position=Me.attributes.position,ge.attributes.uv=Me.attributes.uv;let fe=new Float32Array(J*3),Vt=new Float32Array(J);for(let Q=0;Q<ie;Q++)fe.set([((Q+.5)/ie-.5)*n.w*.88,r+.12,s+.2],Q*3);for(let Q=0;Q<_e;Q++)fe.set([((Q+.5)/_e-.5)*n.w*.7,r+.28,s-.15],(ie+Q)*3);l.forEach((Q,Pt)=>fe.set(Q,(ie+_e+Pt)*3)),Vt.fill(1,ie),ge.setAttribute("aPos",new $e(fe,3)),ge.setAttribute("aMode",new $e(Vt,1)),ge.instanceCount=J,_={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let St=new Te({uniforms:{...e,..._},...mi,vertexShader:z2,fragmentShader:k2});x=new he(ge,St),x.frustumCulled=!1,x.renderOrder=4,x.layers.set(2),st.add(x),c&&(C={uBack:{value:0}},N=new he(new De(c.w,c.h),new Te({uniforms:{...e,...C},...mi,side:qe,vertexShader:um,fragmentShader:H2})),N.position.set(c.x,c.y+c.h/2,c.z),N.visible=!1,N.raycast=()=>{},st.add(N)),L=new Sn,L.visible=!1,L.layers.set(2);let Xt=new he(new hn(.0165,.0145,.13,14),new Dn({color:"#121622",roughness:.48,metalness:.4}));Xt.position.y=.065;let Qt=new he(new hn(.0205,.0175,.022,14),new Dn({color:"#cbd5e1",roughness:.22,metalness:.88}));Qt.position.y=.134;let D={uStickCol:{value:new Kt("#02b4f5")},uBoost:{value:0},uHdr:e.uHdr};k=new Te({uniforms:D,vertexShader:`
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
        }`}),k.userData={u:D};let b=new he(new hn(.0185,.0175,.215,16),k);b.position.y=.252;let G=new he(new hn(.013,.0185,.022,16),k);G.position.y=.37,H=new en({map:h,color:"#02b4f5",transparent:!0,opacity:.42,blending:Mn,depthWrite:!1,side:qe});let ct=new he(new De(.28,.4),H);ct.position.set(0,.255,-.012),L.add(Xt,Qt,b,G,ct),L.traverse(Q=>{Q.layers.set(2),Q.renderOrder=8}),t.add(L),t.parent||i.add(t),O()}function _t(){p||(I(),B=0,T.uAge.value=0,f.visible=!0)}function xt(){z=Math.min(1,z+.85)}function j(st,ft,Lt,{house:q,mode:Ht,cmp:re,pr:zt,light:Jt}){let Wt=ft&&q<.92;if(!y){if(!Wt&&B>=11)return;I()}w.uPR.value=zt||1,z=Math.max(0,z-st*3.4),B<11?(B+=st,T.uAge.value=B,f.visible=B<10.6):f.visible=!1,_.uThermal.value=Wt&&Jt?Jt.blinderThermal:0,_.uStrobe.value=Wt&&Jt&&!p?Jt.strobe:0,x.visible=_.uThermal.value>0||_.uStrobe.value>0,N&&(C.uBack.value=Jt?Jt.back:0,N.visible=Wt&&R>=1&&C.uBack.value>.02),R>=1&&(S[0].visible=Wt,S[1].visible=Wt&&R>=2),v.visible=Wt&&!p&&R>=1,Lt&&Lt.t<Z-1&&(Z=-99),Wt&&Lt&&(Lt.fire||Lt.raise>.88&&Lt.hit>.72)&&Lt.t-Z>15&&B>10.5&&(Z=Lt.t,_t());let Ut=Wt&&Ht==="seat"&&!re;if(L.visible=Ut,Ut&&Lt){let Gt=p?0:Math.sin(Lt.swing*Math.PI),oe=Lt.hit||0,ce=Lt.raise||0,jt=z*.11+ce*.04;L.position.set(.24-Gt*.018,-.34+Math.abs(Gt)*.038+oe*.016+jt,-.52),L.rotation.set(.18-Gt*.34-z*.45-ce*.14,-.14,.24-Gt*.18),gt.copy(e.uC1.value),k.userData.u.uStickCol.value.copy(gt),k.userData.u.uBoost.value=Math.min(1,oe*.45+z*.75),H.color.copy(gt),H.opacity=.34+oe*.2+ce*.14+z*.24}}return{update:j,launchConfetti:_t,pump:xt,setTier(st){R=Math.max(0,Math.min(2,st)),O()},state(){return{tier:R,confetti:y?f.visible:!1,blinders:y?x.visible:!1,thermal:y?+_.uThermal.value.toFixed(2):0,penlight:y?L.visible:!1,haze:y?S.filter(st=>st.visible).length:0}}}}var Vf=new De(1,1);function Xf(i,t){let e=new Ni;return e.index=Vf.index,e.setAttribute("position",Vf.getAttribute("position")),e.setAttribute("uv",Vf.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new $e(new Float32Array(t*s),s))),e}var Wf=`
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
`,fm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,G2=`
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
`,V2=`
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
`;function dm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=a=>`vec3(${a.map(o=>o.toFixed(3)).join(", ")})`,r=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Te({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${Wf}
      ${t?fm:""}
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
      ${Wf}
      ${G2}
      ${n?V2:""}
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
      }`})}function pm(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Te({uniforms:i,transparent:!0,depthWrite:!1,blending:Mn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${jn}
      ${Wf}
      ${t?fm:""}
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
      }`})}function ha(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],a=e-s[1],o=r*r+a*a;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(o,c*c)))}}return n.y0+(n.k||0)*o}var Vo=(i,t)=>i*65536+t;function Pu(){let i=new Map;return{map:i,add(t,e,n){let s=Vo(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),a=Math.floor((t+n)/4),o=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=a;c++)for(let u=o;u<=l;u++){let p=i.get(Vo(c,u));if(p){let h=p.list;for(let d=0;d<h.length;d++)if(s(h[d]))return!0}}return!1}}}var mm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function Iu(i){let t=Pu(),e=new Map;for(let f=0;f<i.length;f++){let x=i[f];if(t.add(x.x,x.z,x),x.kind==="floor")continue;let _=mm(x),N=e.get(_);N||e.set(_,N=new Map);let C=N.get(x.row);C||N.set(x.row,C={block:x.block,row:x.row,y:x.y,yaw:x.yaw,ax:Math.cos(x.yaw),az:-Math.sin(x.yaw),nx:Math.sin(x.yaw),nz:Math.cos(x.yaw),t0:1/0,t1:-1/0,v:0,n:0});let L=x.x*C.ax+x.z*C.az;L<C.t0&&(C.t0=L),L>C.t1&&(C.t1=L),C.v+=x.x*C.nx+x.z*C.nz,C.n++}let n=[],s=[];for(let[f,x]of e){let _=[...x.values()].sort((C,L)=>C.y-L.y),N={key:f,rows:_};_.forEach((C,L)=>{C.v/=C.n,C.i=L,C.part=N,C.link=[null,null],C.grounded=!1,s.push(C)}),n.push(N)}let r=new Map;for(let f of s){let x=`${f.yaw.toFixed(2)}|${f.y.toFixed(1)}`,_=r.get(x);_?_.push(f):r.set(x,[f])}for(let f of s)f.inside=r.get(`${f.yaw.toFixed(2)}|${f.y.toFixed(1)}`).some(x=>x.part!==f.part&&Math.abs(x.v-f.v)<.25&&x.t0<f.t0&&x.t1>f.t1);for(let f of n)f.inside=f.rows.every(x=>x.inside);let a=(f,x,_=0)=>[f.ax*x+f.nx*(f.v+_),f.az*x+f.nz*(f.v+_)];function o(f,x,_,N,C,L){let k=Math.cos(_),H=-Math.sin(_),R=Math.sin(_),B=Math.cos(_),z=Math.hypot(N,C)+.3,Z=L-.4,gt=Math.floor((f-z)/4),rt=Math.floor((f+z)/4),O=Math.floor((x-z)/4),I=Math.floor((x+z)/4),_t=t.map,xt=N+.25,j=C+.25,st=-1/0;for(let ft=gt;ft<=rt;ft++)for(let Lt=O;Lt<=I;Lt++){let q=_t.get(Vo(ft,Lt));if(!q||q.minY>Z||q.maxY<=st)continue;let Ht=q.list;for(let re=0;re<Ht.length;re++){let zt=Ht[re];if(zt.y>Z||zt.y<=st)continue;let Jt=zt.x-f,Wt=zt.z-x;Math.abs(Jt*k+Wt*H)<xt&&Math.abs(Jt*R+Wt*B)<j&&(st=zt.y)}}return st}function l(f,x,_,N,C,L,k){let H=Math.cos(_),R=-Math.sin(_),B=Math.sin(_),z=Math.cos(_),Z=Math.hypot(N,C)+.3,gt=Math.floor((f-Z)/4),rt=Math.floor((f+Z)/4),O=Math.floor((x-Z)/4),I=Math.floor((x+Z)/4),_t=t.map,xt=N+.23,j=C+.2;for(let st=gt;st<=rt;st++)for(let ft=O;ft<=I;ft++){let Lt=_t.get(Vo(st,ft));if(!Lt||Lt.maxY+2.1<=L||Lt.minY>=k)continue;let q=Lt.list;for(let Ht=0;Ht<q.length;Ht++){let re=q[Ht];if(re.y+2.1<=L||re.y>=k)continue;let zt=re.x-f,Jt=re.z-x;if(Math.abs(zt*H+Jt*R)<xt&&Math.abs(zt*B+Jt*z)<j)return!0}}return!1}let c=Pu(),u=1/0;for(let f of s){f.y<u&&(u=f.y);let x=Math.max(1,Math.ceil((f.t1-f.t0)/2));for(let _=0;_<=x;_++){let[N,C]=a(f,f.t0+(f.t1-f.t0)*_/x);c.add(N,C,{x:N,z:C,y:f.y})}}function p(f,x,_,N,C){let L=C-.4;if(u>L)return!1;let k=Math.cos(_),H=-Math.sin(_),R=Math.sin(_),B=Math.cos(_),z=36,Z=z/2,gt=f-R*Z,rt=x-B*Z,O=Math.abs(k)*N+Math.abs(R)*Z,I=Math.abs(H)*N+Math.abs(B)*Z,_t=Math.floor((gt-O)/4),xt=Math.floor((gt+O)/4),j=Math.floor((rt-I)/4),st=Math.floor((rt+I)/4),ft=c.map;for(let Lt=_t;Lt<=xt;Lt++)for(let q=j;q<=st;q++){let Ht=ft.get(Vo(Lt,q));if(!Ht||Ht.minY>L)continue;let re=Ht.list;for(let zt=0;zt<re.length;zt++){let Jt=re[zt];if(Jt.y>L)continue;let Wt=Jt.x-f,Ut=Jt.z-x,Gt=-(Wt*R+Ut*B);if(Gt>.3&&Gt<z&&Math.abs(Wt*k+Ut*H)<N)return!0}}return!1}let h=f=>f.part.rows[0].y>=9;function d(f,x,_,N,C,L,k,H,R=!0){if(R&&o(f,x,_,N,C,L)===-1/0&&!p(f,x,_,N+(H?2.5:0),L))return{grounded:!0,h:L+.05};let B=o(f-Math.sin(_)*3,x-Math.cos(_)*3,_,N,C+3,L);return{grounded:!1,h:Math.min(L+.05,B===-1/0?2.2:Math.max(.35,k+.08,Math.min(2.2,L-B-2.1)))}}let m=[Pu(),Pu()];for(let f of s)f.end=[a(f,f.t0),a(f,f.t1)],m[0].add(f.end[0][0],f.end[0][1],f),m[1].add(f.end[1][0],f.end[1][1],f);function y(f,x){let[_,N]=f.end[x],C=x?1:-1,L=null,k=1/0;return m[1-x].near(_,N,11,H=>{if(H.part===f.part||Math.abs(H.y-f.y)>.36||H.nx*f.nx+H.nz*f.nz<.45)return!1;let R=H.end[1-x][0]-_,B=H.end[1-x][1]-N,z=Math.hypot(R,B),Z=C*(R*f.ax+B*f.az),gt=Math.abs(R*f.nx+B*f.nz);if(z>11||Z<.25||gt>.5+Z*.6||z>9&&H.nx*f.nx+H.nz*f.nz>.995)return!1;let rt=z+Math.abs(H.y-f.y)*3;return rt<k&&(k=rt,L=H),!1}),L}let v=[],g=new Map;for(let f of s)g.set(f,y(f,0));for(let f of s){let x=y(f,1);if(!x||g.get(x)!==f)continue;let[_,N]=f.end[1],[C,L]=x.end[0],k=C-_,H=L-N,R=Math.hypot(k,H),B=Math.atan2(-H,k),z=Math.min(f.y,x.y),Z={a:f,b:x,x:(_+C)/2,z:(N+L)/2,yaw:B,ax:Math.cos(B),az:-Math.sin(B),nx:Math.sin(B),nz:Math.cos(B),dist:R,y:z,grounded:!1,next:null,prev:null};R>.7&&l(Z.x,Z.z,B,R/2-.3,.2,z-.3,z-.01)||(f.link[1]=x.link[0]=Z,v.push(Z))}for(let f of v){let x=f.a.part.rows[f.a.i+1],_=f.b.part.rows[f.b.i+1],N=x&&x.link[1]||null;N&&N.b.part===f.b.part?(f.next=N,N.prev=f):_&&_.link[0]&&_.link[0].a.part===f.a.part&&(f.next=_.link[0],_.link[0].prev=f)}let w=(f,x)=>f.i===0&&f.y>x.y+.1;for(let f of s)f.open=[0,1].map(x=>{if(f.link[x])return!1;let[_,N]=f.end[x],C=x?1:-1;return!m.some(L=>L.near(_,N,2.2,k=>k.part!==f.part&&Math.abs(k.y-f.y)<=1.2&&!w(k,f)&&k.end.some(H=>{let R=H[0]-_,B=H[1]-N,z=C*(R*f.ax+B*f.az);return z>.3&&z<2.05&&Math.abs(R*f.nx+B*f.nz)<.65})))});function S(f,x){let[_,N]=f.end[x],C=x?1:-1,L=1/0;for(let B of m)B.near(_,N,2.6,z=>{if(z.part===f.part||Math.abs(z.y-f.y)>7||w(z,f))return!1;for(let Z of z.end){let gt=Z[0]-_,rt=Z[1]-N,O=C*(gt*f.ax+rt*f.az);O>.2&&O<2.6&&Math.abs(gt*f.nx+rt*f.nz)<.7&&O<L&&(L=O)}return!1});let k=L<2.6?Math.max(0,L/2+.12-.35):0;if(k<.05)return 0;let[H,R]=a(f,x?f.hi+k/2:f.lo-k/2);return l(H,R,f.yaw,k/2,.3,f.y-.35,f.y-.01)?0:k}let M=[],T=(f,x,_,N,C,L,k)=>{let H=.375+C,R=(.375-C)/2;M.push({x:x+f.nx*R,y:L-k.h/2,z:_+f.nz*R,yaw:f.yaw,w:N,h:k.h,d:H,grounded:k.grounded})};for(let f of s){let x=f.part.rows,_=x[f.i-1],N=x[f.i+1];f.lo=f.t0-.35,f.hi=f.t1+.35;let C=N?f.v-N.v:0,L=C>.575+.375-.03&&C<=1.35?C-.375+.03:.575;if(_&&_.v-f.v<1.35)for(let[z,Z,gt]of[[0,f.t0,_.t0],[1,f.t1,_.t1]]){let rt=z?gt-Z:Z-gt;if(rt<.3||rt>4)continue;let O=(Z+gt)/2+(z?.4:-.4),[I,_t]=a(f,O);l(I,_t,f.yaw,Math.max(.05,rt/2-.1),.4,f.y-.5,f.y-.01)||l(I,_t,f.yaw,rt/2,.25,f.y-.01,f.y+.05)||(z?f.hi=gt+.35:f.lo=gt-.35)}f.link[0]||(f.lo-=S(f,0)),f.link[1]||(f.hi+=S(f,1));let k=f.hi-f.lo,[H,R]=a(f,(f.lo+f.hi)/2),B=d(H,R,f.yaw,k/2,.45,f.y,N?N.y-f.y:0,h(f));f.grounded=B.grounded,f.bottom=f.y-B.h,T(f,H,R,k,L,f.y,B)}for(let f of v){if(f.dist<.72){f.grounded=f.a.grounded&&f.b.grounded,f.bottom=Math.max(f.a.bottom,f.b.bottom);continue}let x=.575;f.next&&(x=Math.max(x,Math.min(9,-((f.next.x-f.x)*f.nx+(f.next.z-f.z)*f.nz)-.375+.06)));let _=f.dist-.2,N=(.375-x)/2,C=(.375+x)/2;for(;_>.3&&l(f.x+f.nx*N,f.z+f.nz*N,f.yaw,_/2,C-.2,f.y-.35,f.y-.01);)_-=.2;if(_<=.3)continue;let L=f.a.grounded&&f.b.grounded,k=d(f.x,f.z,f.yaw,_/2,.45,f.y,f.next?f.next.y-f.y:0,h(f.a),L);L||(k.h=Math.min(k.h,Math.max(.35,f.y-Math.max(f.a.bottom,f.b.bottom)))),f.grounded=k.grounded,f.bottom=f.y-k.h,T(f,f.x,f.z,_,x,f.y-.004,k)}return{rows:s,parts:n,links:v,treads:M,at:a,rowOf:new Map(s.map(f=>[`${f.part.key}|${f.row}`,f]))}}function gm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${mm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),a=-Math.sin(s),o=1/0,l=-1/0,c=0,u=0;for(let m of n){let y=m.x*r+m.z*a;o=Math.min(o,y),l=Math.max(l,y),c+=m.x,u+=m.z}let p=c/n.length,h=u/n.length,d=(o+l)/2-(p*r+h*a);e.push({x:p+r*d-Math.sin(s)*.1,y:n[0].y-2.2/2,z:h+a*d-Math.cos(s)*.1,yaw:s,w:l-o+.7,h:2.2,d:.95})}return e}var da=[0,23.5],Lu=4,Yf=()=>{};function W2(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let a=t[Math.max(0,r-1)],o=t[Math.min(e-1,r+1)],l=o[0]-a[0],c=o[1]-a[1],u=Math.hypot(l,c)||1;l/=u,c/=u;let p=-c,h=l;p*(da[0]-t[r][0])+h*(da[1]-t[r][1])<0&&(p=-p,h=-h),s.push([p,h])}return{len:i.len,pose(r,a){let o=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,o/n),c=Math.floor(l),u=l-c,p=t[c],h=t[Math.min(e-1,c+1)],d=s[c],m=s[Math.min(e-1,c+1)],y=d[0]+(m[0]-d[0])*u,v=d[1]+(m[1]-d[1])*u,g=Math.hypot(y,v)||1;return y/=g,v/=g,{x:p[0]+(h[0]-p[0])*u+y*a,z:p[1]+(h[1]-p[1])*u+v*a,nx:y,nz:v,yaw:Math.atan2(y,v)}}}}var Du=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function fa(i){let t=Math.max(0,Math.min(Du.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return Du[e]+(Du[e+1]-Du[e])*n}var X2=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],Y2=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function vm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,a]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(a-s)}return i[i.length-1][1]}function q2(i){return i<32.5?vm(X2,i):i>287.22?vm(Y2,i):12.05}var K2=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function Z2(i){let t=6;for(let[e,n,s]of K2)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function $2(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function J2(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var xm=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],j2=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],Q2=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function tb(i){let t={};for(let[O,I]of Object.entries(i.frames||{}))t[O]=W2(I);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new dn;e.rotation.order="YXZ";let n=(O,I,_t,xt,j,st,ft,Lt,q=0)=>{e.position.set(I,_t,xt),e.rotation.set(q,j,0),e.scale.set(st,ft,Lt),e.updateMatrix(),O.push(e.matrix.clone())},s=[],r=[],a=[],o=[],l=[],c=[],u=[],p=[],h=[],d=[],m=[],y=[],v=[],g=[],w=[],S=(O,I,_t,xt,j)=>{let st=new Kt(j),ft=v.length/3;for(let Lt of[O,I,_t,xt])v.push(Lt[0],Lt[1],Lt[2]),g.push(st.r,st.g,st.b);w.push(ft,ft+1,ft+2,ft,ft+2,ft+3)};function M({frame:O,u0:I,u1:_t,vFrontFn:xt,vBackFn:j,yOfV:st,ground:ft,soffitThick:Lt=.85,rearTopY:q,step:Ht=2,topCol:re="#5a5e66",wallCol:zt="#4a4e57",fasciaCol:Jt="#7d828c"}){let Wt=Math.max(2,Math.ceil((_t-I)/Ht)),Ut=[];for(let ce=0;ce<=Wt;ce++){let jt=I+(_t-I)*ce/Wt,ee=xt(jt),$t=j(jt);if(ee<=$t+.3){Ut.push(null);continue}let me=O.pose(jt,ee),ie=O.pose(jt,$t),_e=st(ee)-.16,J=st($t)-.16,Me=ft?0:_e-Lt,ge=ft?0:J-Lt;Ut.push({u:jt,vf:ee,vb:$t,pf:me,pb:ie,yf:_e,yb:J,yfBot:Me,ybBot:ge,ft:[me.x,_e,me.z],fb:[me.x,Me,me.z],bt:[ie.x,J,ie.z],bb:[ie.x,ge,ie.z],rt:[ie.x,Math.max(J+1.2,q||J+2.4),ie.z]})}for(let ce=0;ce<Ut.length-1;ce++){let jt=Ut[ce],ee=Ut[ce+1];!jt||!ee||(S(jt.ft,ee.ft,ee.bt,jt.bt,re),ft||S(jt.bb,ee.bb,ee.fb,jt.fb,"#4e535d"),S(jt.fb,ee.fb,ee.ft,jt.ft,ft?zt:Jt),S(ee.bb,jt.bb,jt.rt,ee.rt,zt),Math.abs(ee.vb-jt.vb)>.6&&S(jt.bb,ee.bb,ee.rt,jt.rt,zt))}let Gt=Ut.find(Boolean),oe=Ut.slice().reverse().find(Boolean);Gt&&(S(Gt.fb,Gt.ft,Gt.bt,Gt.bb,zt),S(Gt.bb,Gt.bt,Gt.rt,[Gt.pb.x,Gt.ybBot,Gt.pb.z],zt)),oe&&S(oe.bt,oe.ft,oe.fb,oe.bb,zt)}function T({frame:O,u0:I,u1:_t,vFrontFn:xt,yOfV:j,ledgeH:st=.62,topH:ft=1.14,bars:Lt=4,step:q=2.6,withLedge:Ht=!0,wallDown:re=!1}){let zt=Math.max(1,Math.ceil((_t-I)/q)),Jt=0;for(let Wt=0;Wt<zt;Wt++){let Ut=I+(_t-I)*Wt/zt,Gt=I+(_t-I)*(Wt+1)/zt,oe=xt(Ut),ce=xt(Gt),jt=O.pose(Ut,oe),ee=O.pose(Gt,ce),$t=j(oe),me=j(ce),ie=ee.x-jt.x,_e=ee.z-jt.z,J=me-$t,Me=Math.hypot(ie,_e);if(Me<.05)continue;let ge=(jt.x+ee.x)/2,fe=(jt.z+ee.z)/2,Vt=($t+me)/2,St=-_e/Me,Xt=ie/Me;St*jt.nx+Xt*jt.nz<0&&(St=-St,Xt=-Xt);let Qt=Math.atan2(St,Xt),D=Me+.06,b=Math.hypot(Me,J)+.05;if(Ht)if(re){let G=Vt+st;n(o,ge,G/2,fe,Qt,D,G,.28),n(a,ge,Vt+st+.04,fe,Qt,D,.08,.32)}else n(r,ge,Vt+st/2-.06,fe,Qt,D,st+.12,.22),n(a,ge,Vt+st+.03,fe,Qt,D,.06,.25);if(Lt>0){let G=st+.11;for(let ct=0;ct<Lt;ct++){let Q=Vt+G+ct*(ft-G)/Math.max(1,Lt-1),Pt=ct===Lt-1?.032:.016;n(u,ge,Q,fe,Qt,b,Pt,Pt)}}else ft>st+.05&&n(u,ge,Vt+ft,fe,Qt,b,.034,.034);if(Jt+=Me,Wt===0||Wt===zt-1||Jt>=1.8){Jt=0;let G=Math.max(.14,ft-st+.04);n(p,jt.x,$t+st+G/2-.02,jt.z,Qt,.038,G,.038)}}}let f=(O,I,_t,xt,j,st,ft,Lt,q=4.5)=>{let Ht=Math.max(1,Math.ceil(Math.abs(xt-_t)/q));for(let re=0;re<Ht;re++){let zt=_t+(xt-_t)*re/Ht,Jt=_t+(xt-_t)*(re+1)/Ht,Wt=I.pose(zt,j),Ut=I.pose(Jt,j),Gt=I.pose((zt+Jt)/2,j),oe=Math.hypot(Ut.x-Wt.x,Ut.z-Wt.z)+.08;n(O,Gt.x,st,Gt.z,Gt.yaw,oe,ft,Lt)}},x=O=>.12+(Math.max(1,Math.min(38,38-(O-.35)/.855))-1)/37*(6.53-.12),_=O=>O>=79.8&&O<=128||O>=190.9&&O<=239.9?27.6:O>=128&&O<=140.6||O>=178.8&&O<=190.9?16.5:O>140.6&&O<178.8?28.4:fa(O);M({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:fa,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:fa,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2});let N=O=>{let I=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(O<=0)return I[0][1];for(let _t=0;_t<I.length-1;_t++)if(O<=I[_t+1][0])return I[_t][1]+(O-I[_t][0])/(I[_t+1][0]-I[_t][0])*(I[_t+1][1]-I[_t][1]);return I[I.length-1][1]};for(let O of[1,-1]){let I=[[O*38,29.09],[O*54.91,4.67],[O*72.9,-13.3]],_t=[0,29.7033,55.1308];for(let xt=0;xt<2;xt++){let j=I[xt],st=I[xt+1],ft=_t[xt],Lt=_t[xt+1],q=10;for(let Ht=0;Ht<q;Ht++){let re=Ht/q,zt=(Ht+1)/q,Jt=(re+zt)/2,Wt=j[0]+(st[0]-j[0])*re,Ut=j[1]+(st[1]-j[1])*re,Gt=j[0]+(st[0]-j[0])*zt,oe=j[1]+(st[1]-j[1])*zt,ce=ft+(Lt-ft)*Jt,jt=N(ce),ee=Gt-Wt,$t=oe-Ut,me=Math.hypot(ee,$t)+.06,ie=-$t/me,_e=ee/me;ie*(da[0]-(Wt+Gt)/2)+_e*(da[1]-(Ut+oe)/2)<0&&(ie=-ie,_e=-_e);let J=Math.atan2(ie,_e),Me=(Wt+Gt)/2,ge=(Ut+oe)/2;n(o,Me,jt/2,ge,J,me,jt,.34),n(a,Me,jt+.04,ge,J,me,.08,.38),ce>=20&&(n(u,Me,jt+.24,ge,J,me,.045,.045),Ht%2===0&&n(p,Wt,jt+.14,Ut,J,.036,.22,.036))}}}T({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:fa,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),T({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),T({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),T({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:fa,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let C=O=>11.32+(Math.max(1,Math.min(19,19-(O- -4.005)/.845))-1)/18*(18.35-11.32),L=O=>q2(O)+.3;M({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:L,vBackFn:()=>-4.65,yOfV:C,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),T({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:L,yOfV:C,ledgeH:.56,topH:1.08,bars:4,step:2.8});let k=O=>15.62+(Math.max(12,Math.min(15,15-O/.845))-12)/3*(16.79-15.62);M({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:k,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:k,ledgeH:.56,topH:1.08,bars:4,step:2}),M({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:k,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),T({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:k,ledgeH:.56,topH:1.08,bars:4,step:2});let H=O=>20.64+(Math.max(1,Math.min(8,8-(O- -4.01)/.87))-1)/7*(24.14-20.64);for(let[O,I]of[[61.8,113.4],[206.1,257.6]])M({frame:t.IN,u0:O,u1:I,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:H,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),T({frame:t.IN,u0:O,u1:I,vFrontFn:()=>3.12,yOfV:H,ledgeH:.56,topH:1.08,bars:4,step:2.8});let R=O=>26.84+(Math.max(1,Math.min(7,7-(O- -9.74)/.87))-1)/6*(30.32-26.84);M({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:R,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),T({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:R,ledgeH:.56,topH:1.08,bars:4,step:2.8});let B=O=>33.11+(Math.max(1,Math.min(18,18-(O- -27.26)/.87))-1)/17*(42.49-33.11);M({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:Z2,yOfV:B,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),T({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:B,ledgeH:.56,topH:1.08,bars:4,step:2.8});let z=O=>2.83+(Math.max(1,Math.min(14,14-(O-.26)/.87))-1)/13*(6.73-2.83);M({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:$2,yOfV:z,ground:!0,rearTopY:9.6,step:2.5}),T({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:z,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let Z=O=>9.5+(Math.max(1,Math.min(19,19-(O- -12.33)/.87))-1)/18*(18.77-9.5);M({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:J2,yOfV:Z,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),T({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:Z,ledgeH:.5,topH:1.2,bars:4,step:3});let gt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let O of[1,-1]){let I=O*72.39,_t=-19.12;n(s,I,10.325,_t,0,.32,20.65,.32);let xt=O>0?Math.PI*.25:-Math.PI*.25,j=I-O*.28,st=_t-.28,ft=I-O*.54,Lt=_t-.54;n(s,ft,12.36,Lt,xt,.06,16.54,.06);for(let q of gt)n(s,j,q,st,xt,.72,.08,.06);n(h,j,12.36,st,xt,.68,16.4,.02)}let rt=null;for(let O=0;O<xm.length;O++){let I=xm[O],_t=fa(I)+.12,xt=t.IN2.pose(I,_t);if(n(l,xt.x,3.02,xt.z,xt.yaw,.075,5.15,.075),O%2===0&&n(l,xt.x+xt.nx*.2,5.15,xt.z+xt.nz*.2,xt.yaw,.22,.58,.2),rt&&Math.abs(I-rt.u)<12){let j=(xt.x+rt.x)/2,st=(xt.z+rt.z)/2,ft=Math.hypot(xt.x-rt.x,xt.z-rt.z),Lt=Math.atan2(xt.nx+rt.nx,xt.nz+rt.nz);n(l,j,5.58,st,Lt,ft,.03,.03),n(y,j,3.25,st,Lt,ft,4.6,.02)}rt={u:I,x:xt.x,z:xt.z,nx:xt.nx,nz:xt.nz}}for(let[O,I]of[[79.8,128],[190.9,239.9]])f(o,t.IN2,O,I,32,.78,1.56,.34,4),f(a,t.IN2,O,I,32,1.58,.08,.38,4),f(l,t.IN2,O,I,29.8,.32,.64,4.2,5);for(let O of[128.05,140.55,178.85,190.85])for(let _t=0;_t<6;_t++){let xt=_t/6,j=(_t+1)/6,st=32.2-(xt+j)/2*15.6,ft=1.48+(xt+j)/2*2.15,Lt=t.IN2.pose(O,st);n(o,Lt.x,ft/2,Lt.z,Lt.yaw,.3,ft,15.6/6+.08)}f(o,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let O=16;O<=304;O+=3.6){let I=t.IN2.pose(O,6.4);n(o,I.x,10.22,I.z,I.yaw,.46,.48,10.8)}for(let O=22;O<=298;O+=9.5){let I=t.IN2.pose(O,11.2);n(l,I.x,9.92,I.z,I.yaw,.5,.45,.95)}f(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),f(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),f(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),f(a,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),f(u,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),f(h,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),f(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),f(d,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let O=0;O<=18;O++){let I=113.4+92.69999999999999*O/18,_t=t.IN.pose(I,-7.25);n(r,_t.x,24.15,_t.z,_t.yaw,.26,4.25,.42);let xt=t.IN.pose(I,-3.28);n(p,xt.x,22.84,xt.z,xt.yaw,.04,.28,.04)}f(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),f(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),f(h,t.OUT,38,197.5,-10,25.8,2.55,.08,6),f(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),f(a,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let O of j2){let I=t.OUT.pose(O,-15);n(r,I.x,21.75,I.z,I.yaw,.54,5.2,.54);let _t=t.OUT.pose(O,-12);n(d,_t.x,21.35,_t.z,_t.yaw,1.4,.14,.28)}for(let O of Q2){let I=t.OUT.pose(O,-9.4);n(r,I.x,25.85,I.z,I.yaw,.42,2.85,.95)}for(let O of[1,-1]){let I=O*(50.2*Math.PI/180),_t=104.5,xt=da[0]+Math.sin(I)*_t,j=da[1]-Math.cos(I)*_t,st=Math.atan2(-Math.sin(I),Math.cos(I));n(r,xt,18.6,j,st,19.5,17.5,2.2),n(a,xt-Math.sin(I)*1.18,18.35,j+Math.cos(I)*1.18,st,20,.48,.55),n(a,xt-Math.sin(I)*1.18,23.85,j+Math.cos(I)*1.18,st,20,.48,.55),n(l,xt,31.1,j,st,14.2,7.5,1.4);for(let ft of[-1,1]){let Lt=Math.cos(I)*(ft*8.4),q=Math.sin(I)*(ft*8.4);n(r,xt+Lt,31.1,j+q,st,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),f(m,t.IN2,32.3,287,12.46,11.25,.96,.14,5),f(m,t.IN,62,110,3.22,20.68,.88,.14,5),f(m,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),f(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),f(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),f(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),f(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:v,col:g,idx:w},yellow:s,concrete:r,ledge:a,soffit:o,darkMetal:l,greenPad:c,rails:u,posts:p,glass:h,warmGlow:d,ribbon:m,netMesh:y}}function ym(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new mn(i,t,s),a=new Kt,o=0;for(let l=0;l<e.length;l++){a.set(e[l][0]);let c=e[l][1];for(let u=0;u<c.length;u++)r.setMatrixAt(o,c[u]),r.setColorAt(o,a),o++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=Yf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Wo(i,t,e,n){if(!e.length)return null;let s=new mn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=Yf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function _m({scene:i,venue:t}){let e=tb(t);if(!e)return null;let n=new pn;n.setAttribute("position",new Xe(e.bowl.pos,3)),n.setAttribute("color",new Xe(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new he(n,new yn({vertexColors:!0,side:qe}));s.raycast=Yf,s.frustumCulled=!1,i.add(s);let r=new He(1,1,1),a=new He(1,1,1),o=a.attributes.position,l=new Float32Array(o.count*3);for(let p=0;p<o.count;p++){let h=o.getY(p)>0?1.1:.5;l[p*3]=l[p*3+1]=l[p*3+2]=h}a.setAttribute("color",new On(l,3));let c=new yn({vertexColors:!0}),u=[ym(a,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),ym(a,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],Lu),Wo(r,new yn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Wo(r,new en({color:"#5e1c26"}),e.ribbon),Wo(r,new en({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,Lu),Wo(r,new en({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:qe}),e.glass,Lu),Wo(r,new en({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:qe}),e.netMesh,Lu)];for(let p of u)p&&i.add(p);return[s,...u]}var Mm=()=>{};function Xo(i,t,e,n=0){if(!e.length)return null;let s=new mn(i,t,e.length);s.raycast=Mm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function qf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new mn(i,t,s);r.raycast=Mm;let a=new Kt,o=0;for(let[l,c]of e){a.set(l);for(let u of c)r.setMatrixAt(o,u),r.setColorAt(o++,a)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function eb(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var nb=[1.15,1.55],Ts=1440;function ib({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(y,v,g,w,S,M)=>M;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),a=[],o=t.cage;o&&a.push([o.at[0],o.at[1]+1.5,n(o.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(y=>y.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];a.push([c[0],c[1],n(c[2])]);let u=r.size?e.filter(y=>!r.has(y.block)):e,p=u.length,h=Math.PI*2,d=y=>Math.min(Ts-1,Math.floor((y+Math.PI)/h*Ts)),m=a.map(([y,v,g])=>{let w=new Uint16Array(p),S=new Uint32Array(Ts+1),M=new Uint32Array(p);for(let f=0;f<p;f++)S[(w[f]=d(Math.atan2(u[f].x-y,u[f].z-g)))+1]++;for(let f=0;f<Ts;f++)S[f+1]+=S[f];let T=S.slice();for(let f=0;f<p;f++)M[T[w[f]]++]=f;return{x:y,y:v,z:g,start:S,order:M}});return(y,v,g,w,S,M,T,f=1.2)=>{let x=Math.cos(g),_=-Math.sin(g),N=Math.sin(g),C=Math.cos(g),L=T-f,k=w+.02,H=S+.02,R=M;for(let B of m){let z=(B.x-y)*x+(B.z-v)*_,Z=(B.x-y)*N+(B.z-v)*C,gt=Math.atan2(y-B.x,v-B.z),rt=0,O=0;for(let xt of[-k,k])for(let j of[-H,H]){let st=Math.atan2(y+x*xt+N*j-B.x,v+_*xt+C*j-B.z)-gt;st>Math.PI?st-=h:st<-Math.PI&&(st+=h),st<rt&&(rt=st),st>O&&(O=st)}let I=Math.floor((gt+rt+Math.PI)/h*Ts),_t=Math.floor((gt+O+Math.PI)/h*Ts);for(let xt=I;xt<=_t;xt++){let j=(xt%Ts+Ts)%Ts;for(let st=B.start[j];st<B.start[j+1];st++){let ft=u[B.order[st]],Lt=(ft.x-y)*x+(ft.z-v)*_-z,q=(ft.x-y)*N+(ft.z-v)*C-Z,Ht=0,re=1;if(Math.abs(Lt)>1e-9){let zt=(-k-z)/Lt,Jt=(k-z)/Lt;Ht=Math.max(Ht,Math.min(zt,Jt)),re=Math.min(re,Math.max(zt,Jt))}else if(Math.abs(z)>k)continue;if(Math.abs(q)>1e-9){let zt=(-H-Z)/q,Jt=(H-Z)/q;Ht=Math.max(Ht,Math.min(zt,Jt)),re=Math.min(re,Math.max(zt,Jt))}else if(Math.abs(Z)>H)continue;if(!(Ht>re))for(let zt of nb){let Jt=ft.y+zt-B.y,Wt=B.y+Jt*Ht,Ut=B.y+Jt*re;if(!(Math.min(Wt,Ut)>T)){for(;Math.max(Wt,Ut)>=R;)if(R+=.5,R>L)return null}}}}}return R}}function sb({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let o=(P,U)=>P*65536+U,l=new Map,c=new Map,u=0,p=1/0,h=1/0,d=-1/0,m=!1,y=new Set,v=new Set;for(let P=0;P<e.length;P++){let U=e[P],X=o(Math.floor(U.x/2),Math.floor(U.z/2)),dt=l.get(X);if(dt||(dt=[],l.set(X,dt)),dt.push(U),U.kind==="floor"){m=!0,U.z<h&&(h=U.z),U.z>d&&(d=U.z),y.add(Math.round(U.x*10)/10),v.add(Math.round(U.z*10)/10);continue}U.y>u&&(u=U.y),U.y<p&&(p=U.y);let $=`${U.block}|${U.yaw.toFixed(2)}`,it=c.get($);it||(it=new Map,c.set($,it));let mt=it.get(U.row);if(!mt){let pt=U.yaw,et=Math.cos(pt),yt=-Math.sin(pt);mt={rowNum:U.row,y:U.y,yaw:pt,ax:et,az:yt,nx:Math.sin(pt),nz:Math.cos(pt),ts:[],sx:0,sz:0,n:0},it.set(U.row,mt)}let Dt=U.x*mt.ax+U.z*mt.az;mt.ts.push(Dt),mt.sx+=U.x,mt.sz+=U.z,mt.n++}function g(P,U,X,dt,$,it,mt){let Dt=Math.cos(X),pt=-Math.sin(X),et=Math.sin(X),yt=Math.cos(X),nt=Math.hypot(dt,$)+.35,Nt=Math.floor((P-nt)/2),ut=Math.floor((P+nt)/2),at=Math.floor((U-nt)/2),Et=Math.floor((U+nt)/2);for(let vt=Nt;vt<=ut;vt++)for(let tt=at;tt<=Et;tt++){let lt=l.get(o(vt,tt));if(lt)for(let kt=0;kt<lt.length;kt++){let qt=lt[kt];if(qt.y+2.1<=it||qt.y>=mt)continue;let Zt=qt.x-P,Yt=qt.z-U,te=Zt*Dt+Yt*pt,de=Zt*et+Yt*yt;if(Math.abs(te)<dt+.23&&Math.abs(de)<$+.22)return!1}}return!0}let w=ib({venue:i,prod:t,seats:e,zStage:n});function S(P){let U=P.px+P.ax*(P.t1-P.mid+.23),X=P.pz+P.az*(P.t1-P.mid+.23),dt=U+P.ax*.6,$=X+P.az*.6,it=Math.floor((dt-1.6)/2),mt=Math.floor((dt+1.6)/2),Dt=Math.floor(($-1.6)/2),pt=Math.floor(($+1.6)/2),et=.85;for(let yt=it;yt<=mt;yt++)for(let nt=Dt;nt<=pt;nt++){let Nt=l.get(o(yt,nt));if(Nt)for(let ut=0;ut<Nt.length;ut++){let at=Nt[ut];if(Math.abs(at.y-P.y)>.8)continue;let Et=at.x-U,vt=at.z-X,tt=Et*P.ax+vt*P.az,lt=Et*P.nx+vt*P.nz;if(tt>.05&&Math.abs(lt)<.65){let kt=tt-.23;kt<et&&(et=kt)}}}return{eX:U,eZ:X,gap:Math.max(0,et)}}let M=[];for(let P of c.values()){let U=[];for(let X of P.values()){X.ts.sort((et,yt)=>et-yt);let dt=X.ts[0],$=X.ts[X.ts.length-1],it=X.sx/X.n,mt=X.sz/X.n,Dt=it*X.ax+mt*X.az,pt=(dt+$)/2;U.push({rowNum:X.rowNum,y:X.y,yaw:X.yaw,ax:X.ax,az:X.az,nx:X.nx,nz:X.nz,ts:X.ts,t0:dt,t1:$,tc:Dt,mid:pt,width:$-dt,px:it+X.ax*(pt-Dt),pz:mt+X.az*(pt-Dt)})}if(U.sort((X,dt)=>X.y-dt.y),U.length){let X=1/0,dt=-1/0;for(let $ of U)$.t0<X&&(X=$.t0),$.t1>dt&&(dt=$.t1);M.push({rows:U,partT0:X,partT1:dt,partMid:(X+dt)/2,partW:dt-X})}}let T=new dn;T.rotation.order="YXZ";let f=(P,U,X,dt,$,it,mt,Dt,pt=0)=>{T.position.set(U,X,dt),T.rotation.set(pt,$,0),T.scale.set(it,mt,Dt),T.updateMatrix(),P.push(T.matrix.clone())},x=[],_=[],N=[],C=[],L=[],k=[],H=[],R=[],B=[],z=[],Z=[],gt=[],rt=[],O=[],I=[],_t=[],xt=[],j=[],st=[],ft=[],Lt=[],q=[],Ht=[],re=[],zt=[],Jt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Wt=Jt.roof||{y0:25,k:0},Ut=(P,U)=>ha(i,P,U),Gt=!!Wt.open,oe=Wt.y0?Wt.y0-3:u+14,ce=Math.min(oe,u+13),jt=u<8?0:u*.65,ee=0,$t=Jt.canopy||{depth:28,outerY:ce,innerY:ce},me=2.2,ie=P=>{let U=P.rows[P.rows.length-1];return!M.some(X=>{let dt=X.rows[X.rows.length-1];if(dt.y<=U.y||dt.nx*U.nx+dt.nz*U.nz<.9)return!1;let $=dt.px-U.px,it=dt.pz-U.pz,mt=-($*U.nx+it*U.nz),Dt=Math.abs($*U.ax+it*U.az);return mt>1&&mt<40&&Dt<P.partW/2})},_e=[],J=i.railStyle==="bars4",Me=i.id==="taipei-dome"&&!!i.frames;!Me&&!r&&(r=Iu(e));function ge(P,U,X,dt,$,it,mt){if(J){if(mt>=8){if(it<.4||!g(P,U,X,it/2-.02,.12,mt,mt+.72))return;f(_,P,mt+.085,U,X,it,.17,.2);for(let yt=0;yt<4;yt++){let nt=mt+.25+yt*.44/3;f(C,P,nt,U,X,it,yt===3?.048:.026,yt===3?.048:.026)}let et=Math.max(2,Math.round(it/1.8)+1);for(let yt=0;yt<et;yt++){let nt=-it/2+.08+(it-.16)*yt/Math.max(1,et-1);f(L,P+dt*nt,mt+.43,U+$*nt,X,.04,.54,.04)}return}if(it<.4||!g(P,U,X,it/2-.02,.12,mt,mt+.65))return;f(x,P,mt+.225,U,X,it,.45,.24),f(C,P,mt+.58,U,X,it,.045,.045);let pt=Math.max(2,Math.round(it/2.2)+1);for(let et=0;et<pt;et++){let yt=-it/2+.08+(it-.16)*et/Math.max(1,pt-1);f(L,P+dt*yt,mt+.515,U+$*yt,X,.036,.14,.036)}return}if(it<.4||!g(P,U,X,it/2-.02,.12,mt,mt+.55))return;f(N,P,mt+.23,U,X,it,.46,.03),f(C,P,mt+.47,U,X,it,.05,.05);let Dt=Math.max(2,Math.round(it/2.2)+1);for(let pt=0;pt<Dt;pt++){let et=-it/2+.08+(it-.16)*pt/Math.max(1,Dt-1);f(L,P+dt*et,mt+.235,U+$*et,X,.045,.47,.045)}}function fe(P,U,X,dt,$,it,mt,Dt=!0){return Me?$<.34||!g(P,X,dt.yaw,$/2,.44,U-it-.1,U+.35)?!1:(f(Z,P+dt.nx*.2,U-it*.55,X+dt.nz*.2,dt.yaw,$,.22,.44),f(Z,P-dt.nx*.2,U-it*.12,X-dt.nz*.2,dt.yaw,$,.22,.44),mt&&(f(gt,P+dt.nx*.41,U-it*.44,X+dt.nz*.41,dt.yaw,$-.06,.03,.04),f(gt,P+dt.nx*.01,U-it*.01,X+dt.nz*.01,dt.yaw,$-.06,.03,.04)),!0):$<.34||!g(P,X,dt.yaw,$/2,.38,U-it-.1,U+.35)?!1:(Dt&&(Dt=g(P+dt.nx*.55,X+dt.nz*.55,dt.yaw,$/2,.18,U-it-.1,U)),f(Z,P,U-.045,X,dt.yaw,$,.12,.77),Dt&&f(Z,P+dt.nx*.55,U-it*.75-.03,X+dt.nz*.55,dt.yaw,$,it*.5+.06,.36),mt&&(f(gt,P+dt.nx*.37,U+.005,X+dt.nz*.37,dt.yaw,$-.06,.03,.04),Dt&&f(gt,P+dt.nx*.72,U-it*.5-.01,X+dt.nz*.72,dt.yaw,$-.06,.03,.04)),!0)}let Vt=(P,U,X)=>({x:P.px+P.ax*(X-P.mid),z:P.pz+P.az*(X-P.mid)}),St=(P,U,X,dt,$,it)=>{let mt=[0];for(let Dt=.5;Dt<=it-1.2;Dt+=.5)mt.push(Dt);for(let Dt of mt)if(g(P,U,X,dt,$,Dt+.08,it))return Dt;return null},Xt=i.floor||{w:54,d:76},Qt=!Me&&!Gt&&p>=5&&p<=7?Xt.w/2+Xt.d/2-(Xt.chamfer||0):null,D=[];for(let P=0;P<=4;P++)for(let U=0;U<=4;U++)D.push([P*.25,U*.25]);D.sort((P,U)=>P[0]+P[1]-U[0]-U[1]||Math.max(...P)-Math.max(...U));function b(P,U,X,dt,$){for(let[it,mt]of D){let Dt=dt-it-mt;if(Dt<.4)continue;let pt=(it-mt)/2,et=U+P.ax*pt,yt=X+P.az*pt;if($(et,yt,Dt))return{x:et,z:yt,w:Dt}}return null}function G(P,U,X,dt,$,it,mt=0,Dt=0,pt=0){let yt=b(P,U,X,dt,(lt,kt,qt)=>g(lt+P.nx*.5,kt+P.nz*.5,P.yaw,qt/2-.02,.14,$-.2,$+1));if(!yt)return null;let{x:nt,z:Nt,w:ut}=yt,at=nt+P.nx*.5,Et=Nt+P.nz*.5,vt=ut/2,tt=null;if($<=6.5&&g(at,Et,P.yaw,vt-.02,.2,.2,$-.1))f(x,at,($+.44)/2,Et,P.yaw,ut,$+.44,.28),g(at,Et,P.yaw,vt-.02,.18,$+.1,$+.55)&&f(_,at,$+.29,Et,P.yaw,ut,.32,.34);else{let lt=at-P.nx*1.25,kt=Et-P.nz*1.25,qt=(Yt,te)=>g(at,Et,P.yaw,vt-.02,.14,te,$+1)&&g(lt,kt,P.yaw,vt-.02,1.35,te,$+.45)?Yt:0,Zt=$>6.5&&qt(2.2,$-1.75)||$>4&&qt(1.5,$-1.05)||.65;if(f(_,at,$+.45-Zt/2,Et,P.yaw,ut,Zt,.24),$>=4&&Dt!==null&&pt!==null){let Yt=it?.26:.14,te=nt+P.nx*Yt,de=Nt+P.nz*Yt,Se=$-.35;tt=St(te,de,P.yaw,vt-.05+mt,.24,Se),tt!==null&&(tt=Math.max(tt,Dt,pt)),tt!==null&&(tt=w(te,de,P.yaw,vt,.22,tt,Se)),tt!==null&&Se-tt>=1.2?f(k,te,tt+(Se-tt)/2,de,P.yaw,ut,Se-tt,.44):tt=null}}return ge(at,Et,P.yaw,P.ax,P.az,ut,$+.45),_e.push({x:at,z:Et,nx:P.nx,nz:P.nz,hw:vt}),tt}function ct(P,U,X,dt,$,it,mt,Dt){for(let pt=it;pt-$>=.2;pt-=Math.max(.3,(it-$)*.25)){let et=($+pt)/2,yt=(pt-$)/2,nt=mt-Dt,Nt=b(P,U-P.nx*et,X-P.nz*et,dt,(ut,at,Et)=>g(ut,at,P.yaw,Et/2-.06,Math.max(.05,yt-.12),nt+.05,mt+.25));if(Nt)return w(Nt.x,Nt.z,P.yaw,Nt.w/2,yt,nt,mt,0)!==nt?!1:(f(B,Nt.x,mt-Dt/2,Nt.z,P.yaw,Nt.w,Dt,yt*2),!0)}return!1}function Q(P,U,X,dt,$){let it=1/0,mt=0,Dt=9,pt=Math.hypot(dt/2,Dt/2),et=U-P.nx*Dt/2,yt=X-P.nz*Dt/2;for(let nt=Math.floor((et-pt)/2);nt<=Math.floor((et+pt)/2);nt++)for(let Nt=Math.floor((yt-pt)/2);Nt<=Math.floor((yt+pt)/2);Nt++){let ut=l.get(o(nt,Nt));if(ut)for(let at=0;at<ut.length;at++){let Et=ut[at];if(Et.y<$-.6||Et.y>$+7)continue;let vt=Et.x-U,tt=Et.z-X,lt=-(vt*P.nx+tt*P.nz);lt>.7&&lt<it&&Math.abs(vt*P.ax+tt*P.az)<dt/2&&(it=lt,mt=Et.y)}}return it<Dt?{g:it,y:mt}:null}function Pt(P,U,X,dt,$,it=0){let mt=Math.max(0,$+1.4-(Gt?4.5:6)),Dt=.8,pt=Q(P,U,X,dt,$),et=pt&&pt.y>$-.1?Math.max($+.15,pt.y+.44):1/0,yt=(Nt,ut,at)=>{for(let Et of[1.4,.9,.45,.15]){let vt=Math.min($+Et,et),tt=mt;for(;tt<vt-.6&&!(g(Nt,ut,P.yaw,at/2-.04,.25,tt+.08,vt+.2)&&(!it||g(Nt,ut,P.yaw,at/2+it,.25,tt+.08,$-1)));)tt+=.5;if(!(tt>=vt-.6)&&(tt=w(Nt,ut,P.yaw,at/2,.23,tt,vt,.6),tt!==null))return f(z,Nt,(vt+tt)/2,ut,P.yaw,at,vt-tt,.46),!0}return!1},nt=!!b(P,U-P.nx*Dt,X-P.nz*Dt,dt,yt);return pt?pt.g>1.1&&ct(P,U,X,dt,.55,pt.g-.38,$+.05,.8):$<u-1&&!ct(P,U,X,dt,.55,3.3,$+.05,$+.05)&&ct(P,U,X,dt,.55,3.3,$+.05,.8),nt}let Ot=(P,U,X,dt)=>{let $=Math.max(1,Math.round((X-U)/7.5)),it=(X-U)/$;for(let mt=0;mt<$;mt++){let[Dt,pt]=r.at(P,U+(mt+.5)*it);dt(Dt,pt,it,mt,$)}return $},Mt=(P,U)=>P.open[U],Rt=(P,U)=>U>0&&Math.abs((P[U].px-P[U-1].px)*P[U].nx+(P[U].pz-P[U-1].pz)*P[U].nz)<=1.35;function Ft(P){let U=P[0],X=P[P.length-1],dt=ut=>P[ut-1].v-P[ut].v,$=(ut,at)=>at?ut.hi-.35:ut.lo+.35,it=(ut,at,Et)=>Et?ut-at:at-ut,mt=[U.t0,U.t1],Dt=[0,0];for(let ut of[0,1]){let at=!1;for(let Et=1;Et<=Math.min(3,P.length-1);Et++){at=at||dt(Et)>1.35;let vt=ut?P[Et].t1:P[Et].t0;if(!at||U.link[ut]||it(vt,mt[ut],ut)<2.5)continue;let tt=Math.min(vt,mt[ut]),lt=Math.max(vt,mt[ut]),kt=U.v-P[Et].v,qt=!0;Ot(U,tt,lt,(Zt,Yt,te)=>{let de=kt/2-.1;qt=qt&&g(Zt-U.nx*de,Yt-U.nz*de,U.yaw,te/2-.3,kt/2-.3,U.y-1.5,U.y+.4)}),qt&&(Ot(U,tt,lt,(Zt,Yt,te)=>ct(U,Zt,Yt,te+.04,-.4,kt-.35,U.y+.01,U.grounded?U.y:1.6)),mt[ut]=vt,Dt[ut]=Et);break}}if(Qt)for(let ut of[0,1]){let at=ut?U.t1:U.t0,Et=ut?-.25:.25,vt=Yt=>{let[te,de]=r.at(U,Yt,.5);return Math.abs(te)+Math.abs(de)>Qt+.1};if(Dt[ut]){for(;it(mt[ut],at,ut)>.3&&vt(mt[ut]-Et);)mt[ut]+=Et;continue}let tt=at;for(;Math.abs(tt-at)<1.6&&!vt(tt);)tt-=Et;if(tt===at||!vt(tt))continue;let lt=Math.min(tt,at)+(ut?.44:-.21),kt=Math.max(tt,at)+(ut?.21:-.44),[qt,Zt]=r.at(U,(lt+kt)/2);kt-lt>.3&&ct(U,qt,Zt,kt-lt,-.4,3,U.y-.02,.8),mt[ut]=tt}let pt=mt[0]-.21,et=mt[1]+.21,yt=[],nt=Ot(U,pt,et,(ut,at,Et)=>yt.push(G(U,ut,at,Et,U.y,U.grounded))),Nt=yt.filter(ut=>ut!==null);U.part.wallBot=U.y<4||!Nt.length?null:Math.max(...Nt);for(let ut=0;ut<=nt;ut++){if(ut===nt&&U.link[1]&&U.link[1].dist<4)continue;let at=[yt[ut-1],yt[ut]].filter(kt=>kt!=null);if(!at.length)continue;let[Et,vt]=r.at(U,pt+(et-pt)*ut/nt,U.grounded?.32:.22),tt=U.y-.35,lt=w(Et,vt,U.yaw,.26,.25,Math.max(...at),tt);lt!==null&&tt-lt>=1.2&&g(Et,vt,U.yaw,.28,.28,lt+.08,tt)&&f(H,Et,lt+(tt-lt)/2,vt,U.yaw,.52,tt-lt,.5)}for(let ut=1;ut<P.length;ut++){let at=P[ut],Et=P[ut-1],vt=dt(ut);if(vt>1.35){let tt=Math.min(Et.lo,at.lo),lt=Math.max(Et.hi,at.hi);Ot(Et,tt,lt,(kt,qt,Zt)=>ct(Et,kt,qt,Zt+.04,.5,vt-.33,Et.y+.01,Et.grounded?Et.y:1.6)),Ot(at,at.t0-.21,at.t1+.21,(kt,qt,Zt)=>{let Yt=b(at,kt,qt,Zt,(we,je,nn)=>g(we+at.nx*.5,je+at.nz*.5,at.yaw,nn/2-.04,.14,at.y-.65,at.y+.95));if(!Yt)return;let te=Yt.x+at.nx*.5,de=Yt.z+at.nz*.5,Se=Math.min(at.y-.36,Et.y);f(_,te,(at.y+.46+Se)/2,de,at.yaw,Yt.w,at.y+.46-Se,.22),ge(te,de,at.yaw,at.ax,at.az,Yt.w,at.y+.45)})}for(let tt of[0,1]){let lt=tt?at.t1:at.t0,kt=$(Et,tt),qt=it(lt,kt,tt),Zt=tt?1:-1;if(qt<=.35||Et.link[tt]||vt>1.35)continue;if(qt<=1.3&&Mt(at,tt)&&Mt(Et,tt)){let[Se,we]=r.at(Et,kt+Zt*.42,.42),[je,nn]=r.at(at,lt+Zt*.42,.42),Ye=Math.hypot(je-Se,nn-we),an=Zt*(we-nn)/Ye,Yn=Zt*(je-Se)/Ye,E=Math.atan2(an,Yn),Y=(Se+je)/2,Ct=(we+nn)/2,bt=at.y+.45,wt=St(Y,Ct,E,Ye/2-.1,.1,bt),se=wt===null?at.y-.65:Math.max(wt,Et.bottom);if(g(Y,Ct,E,Ye/2-.12,.08,se+.08,bt+.5)){f(x,Y,(bt+se)/2,Ct,E,Ye+.12,bt-se,.2),ge(Y,Ct,E,Math.cos(E),-Math.sin(E),Ye,bt);let[xe,ae]=[Y-an*.28,Ct-Yn*.28],ue=Math.max(.4,Et.y-se);g(xe,ae,E,Ye/2-.25,.05,Et.y-ue,Et.y)&&f(B,xe,Et.y-.01-ue/2,ae,E,Ye,ue,.44)}continue}let Yt=tt?kt+.21:lt-.21,te=tt?lt+.21:kt-.21;if(te-Yt<.4)continue;Ot(at,Yt,te,(Se,we,je)=>G(at,Se,we,je,at.y,at.grounded));let de=ut-1;for(;de>=0&&it(lt,$(P[de],tt),tt)>.6;)de--;if(!(de<0&&!Dt[tt])&&de>=0){let Se=P[de],we=Se.v-at.v;we>1.35&&Ot(Se,Yt,te,(je,nn,Ye)=>ct(Se,je,nn,Ye,.5,we-.33,Se.y+.01,Se.grounded?Se.y:1.6))}}}for(let ut of[0,1]){let at=ut?1:-1,Et=null;for(let vt=0;vt<P.length;vt++){let tt=P[vt];if(!Mt(tt,ut)){Et=null;continue}let lt=vt+1<P.length&&dt(vt+1)<=1.35?Math.max(.48,dt(vt+1)-.42):.56,kt=ut?tt.hi+.09:tt.lo-.09,qt=(.46-lt)/2,Zt=(.46+lt)/2,[Yt,te]=r.at(tt,kt,qt),de=St(Yt,te,tt.yaw,.17,Zt-.02,tt.y+.2),Se=de===null?tt.y-1:Math.max(de,tt.bottom),we=Ye=>w(Yt,te,tt.yaw,.17,Zt,Se,tt.y+Ye,0)===Se,je=we(.25)?.25:we(.01)?.01:-9,nn=tt.y+je-Se;if(nn<.3||!g(Yt,te,tt.yaw,.17,Zt-.02,Se+.08,tt.y+.45)){Et=null;continue}if(f(R,Yt,Se+nn/2,te,tt.yaw,.34,nn,Zt*2),Et&&Math.abs(Et.t-kt)<.3&&Et.i===vt-1&&dt(vt)<=1.35){let Ye=dt(vt),an=tt.y-Et.r.y,[Yn,E]=r.at(tt,kt,Ye/2);if(g(Yn,E,tt.yaw,.03,Ye/2,tt.y-an+.7,tt.y+.95)&&(f(C,Yn,tt.y-an/2+.88,E,tt.yaw,.045,.045,Math.hypot(Ye,an)+.05,Math.atan2(an,Ye)),vt%2===0)){let[Y,Ct]=r.at(tt,kt);f(L,Y,tt.y+.56,Ct,tt.yaw,.04,.64,.04)}}Et={t:kt,i:vt,r:tt}}for(let vt=1;vt<P.length;vt++){let tt=P[vt-1];if(it($(tt,ut),$(P[vt],ut),ut)<2||tt.link[ut])continue;let kt=$(tt,ut),qt=$(P[vt],ut);Ot(tt,Math.min(kt,qt)+(ut?.4:-.35),Math.max(kt,qt)+(ut?.35:-.4),(Zt,Yt,te)=>Pt(tt,Zt,Yt,te,tt.y))}}Ot(X,X.lo-.15,X.hi+.15,(ut,at,Et)=>Pt(X,ut,at,Et,X.y))}for(let P=0;P<M.length;P++){let U=M[P],{rows:X,partT0:dt,partT1:$,partMid:it,partW:mt}=U,Dt=X[0],pt=X[X.length-1],et=mt+.42,yt=Me?null:r.parts[P].rows;if(!Me)r.parts[P].inside||Ft(yt);else for(let ut=0;ut<X.length-1;ut++){let at=X[ut],Et=X[ut+1],vt=-((Et.px-at.px)*at.nx+(Et.pz-at.pz)*at.nz);if(vt<=1.35)continue;let tt=Vt(at,it,it),lt=Vt(Et,it,it),kt=vt-.65;if(kt>.3){let Yt=Math.max(1,Math.round((mt+.6)/7.5)),te=(mt+.6)/Yt,de=(tt.x+lt.x)/2,Se=(tt.z+lt.z)/2;for(let we=0;we<Yt;we++){let je=-(mt+.6)/2+(we+.5)*te,nn=de+at.ax*je,Ye=Se+at.az*je;if(g(nn,Ye,at.yaw,te/2-.04,kt/2,at.y-1.55,at.y+.3)&&f(B,nn,at.y+.02-.8,Ye,at.yaw,te,1.6,kt),ut<=2){let an=-((at.px-Dt.px)*at.nx+(at.pz-Dt.pz)*at.nz)+.8;if(an>.7){let Yn=Vt(Dt,it,Dt.t0-.21+(we+.5)*te),E=Yn.x-Dt.nx*(an/2-.35),Y=Yn.z-Dt.nz*(an/2-.35);g(E,Y,Dt.yaw,te/2-.08,an/2,Dt.y-1.55,Dt.y+.4)&&f(B,E,Dt.y+.02-.8,Y,Dt.yaw,te,1.6,an)}}}}let qt=Math.max(1,Math.round((Et.width+.42)/7.5)),Zt=(Et.width+.42)/qt;for(let Yt=0;Yt<qt;Yt++){let te=-(Et.width+.42)/2+(Yt+.5)*Zt,de=Et.px+Et.ax*te+Et.nx*.5,Se=Et.pz+Et.az*te+Et.nz*.5;g(de,Se,Et.yaw,Zt/2-.04,.14,Et.y-.65,Et.y+.5)&&f(_,de,Et.y+.05,Se,Et.yaw,Zt,.82,.22),ge(de,Se,Et.yaw,Et.ax,Et.az,Zt,Et.y+.45)}}let nt=[],Nt=[];for(let ut=0;ut<X.length;ut++){let at=X[ut],Et=ut>0?Math.max(.28,Math.min(.65,at.y-X[ut-1].y)):.42,vt=[];for(let Zt=0;Zt<at.ts.length-1;Zt++){let Yt=at.ts[Zt+1]-at.ts[Zt],te=(at.ts[Zt]+at.ts[Zt+1])/2;if(Yt>1.15&&Yt<3.2){let de=Math.min(.88,Yt-.54),Se=at.px+at.ax*(te-at.mid),we=at.pz+at.az*(te-at.mid);fe(Se,at.y,we,at,de,Et,ut%2===0,Rt(X,ut))}else Yt>=2.4&&Yt<=12&&vt.push({ri:ut,tMid:te,gap:Yt,y:at.y,r:at})}for(let Zt of vt){let Yt=null;for(let te of Nt)if(Math.abs(Zt.tMid-te.tMid)<1.2&&Math.abs(Zt.gap-te.gap)<1.8){Yt=te;break}if(Yt)Yt.rows.push(Zt),Yt.tMid=(Yt.tMid*(Yt.rows.length-1)+Zt.tMid)/Yt.rows.length;else{let te={tMid:Zt.tMid,gap:Zt.gap,rows:[Zt]};nt.push(te),vt._groups=vt._groups||[]}Zt._group=Yt||nt[nt.length-1]}Nt=vt.map(Zt=>Zt._group);let{eX:tt,eZ:lt,gap:kt}=S(at),qt=!Me&&Mt(yt[ut],1)?0:Math.min(.76,kt-.08);if(qt>=.34){let Zt=tt+at.ax*(kt/2),Yt=lt+at.az*(kt/2),te=Rt(X,ut)&&(Me||!yt[ut].link[1]||!!yt[ut].link[1].prev);if(fe(Zt,at.y,Yt,at,qt,Et,ut%2===0,te)&&J&&at.y>=26&&qt>=.5&&(ut%2===0&&g(Zt,Yt,at.yaw,.05,.05,at.y,at.y+.92)&&f(L,Zt,at.y+.45,Yt,at.yaw,.036,.9,.036),ut>0)){let Se=X[ut-1],we=Math.max(.7,Math.hypot((at.px-Se.px)*at.nx+(at.pz-Se.pz)*at.nz,.01)),je=Math.hypot(we,Et),nn=Math.atan2(Et,we),Ye=Zt+at.nx*(we/2),an=Yt+at.nz*(we/2);g(Ye,an,at.yaw,.05,we/2-.05,at.y-Et+.78,at.y+.95)&&f(C,Ye,at.y-Et/2+.88,an,at.yaw,.042,.042,je+.06,nn)}}}for(let ut of nt){if(ut.rows.length<2)continue;let at=ut.rows[0],Et=ut.rows[ut.rows.length-1],vt=at.r,tt=Et.r,lt=vt.px+vt.ax*(ut.tMid-vt.mid),kt=vt.pz+vt.az*(ut.tMid-vt.mid),qt=tt.px+tt.ax*(ut.tMid-tt.mid),Zt=tt.pz+tt.az*(ut.tMid-tt.mid);if(ut.gap<=5.8){let Yt=Math.min(ut.gap-.85,2.8);if(Yt>=1.2){let te=qt-tt.nx*.25,de=Zt-tt.nz*.25;g(te,de,tt.yaw,Yt/2+.25,.7,tt.y-.1,tt.y+2.5)&&(f(rt,te,tt.y+1,de,tt.yaw,Yt,2,1),f(_,te,tt.y+2.15,de,tt.yaw,Yt+.5,.28,1.15),f(I,te+tt.nx*.62,tt.y+2.15,de+tt.nz*.62,tt.yaw,.52,.15,.06));for(let Se of[-1,1])for(let we of ut.rows){let je=we.r.px+we.r.ax*(ut.tMid+Se*(Yt/2+.15)-we.r.mid),nn=we.r.pz+we.r.az*(ut.tMid+Se*(Yt/2+.15)-we.r.mid);g(je,nn,we.r.yaw,.08,.42,we.y,we.y+.95)&&f(L,je,we.y+.42,nn,we.r.yaw,.04,.84,.04)}}}else{let Yt=Math.min(ut.gap-1,8.2),te=(lt+qt)/2,de=(kt+Zt)/2,Se=Math.max(1.8,Math.hypot(qt-lt,Zt-kt)+.5),we=Math.max(2.2,tt.y-vt.y+2);for(;Yt>=3&&w(te,de,tt.yaw,Yt/2+.15,Se/2+.125,vt.y,vt.y+we+.28)!==vt.y;)Yt-=.5;Yt>=3&&g(te,de,tt.yaw,Yt/2,Se/2,vt.y-.1,vt.y+we+.4)&&(f(k,te,vt.y+we/2,de,tt.yaw,Yt,we,Se),f(_,te,vt.y+we+.14,de,tt.yaw,Yt+.3,.28,Se+.25),f(re,te+tt.nx*(Se/2+.02),vt.y+we*.58,de+tt.nz*(Se/2+.02),tt.yaw,Yt*.72,.22,.05))}}if(Dt.y>5&&Dt.width>9){let ut=pt.px-pt.nx*1.35,at=pt.pz-pt.nz*1.35;g(ut,at,pt.yaw,1.5,.75,pt.y-.2,pt.y+2.6)&&(f(rt,ut,pt.y+1.05,at,pt.yaw,2.4,2.1,1.1),f(O,ut,pt.y+2.22,at,pt.yaw,2.9,.32,1.3),f(I,pt.px-pt.nx*.66,pt.y+2.22,pt.pz-pt.nz*.66,pt.yaw,.52,.14,.06))}if(Gt&&pt.y>=jt&&ie(U)){let ut=Vt(pt,it,it),[at,Et]=Jt.plan&&Jt.plan.center||[0,0],vt=$t.openDeg||0,tt=Math.abs(Math.atan2(ut.x-at,-(ut.z-Et)))*180/Math.PI;if(vt>0&&tt<vt)continue;let{depth:lt,outerY:kt,innerY:qt}=$t,Zt=Math.atan2(kt-qt,lt),Yt=Math.hypot(lt,kt-qt),te=(kt+qt)/2,de=lt/2-me,Se=lt-me;if(et>15||ee%2===0){let je=pt.px-pt.nx*me,nn=pt.pz-pt.nz*me;g(je,nn,pt.yaw,.7,.8,0,kt)&&(f(_t,je,kt/2,nn,pt.yaw,1.15,kt,1.35),f(xt,pt.px+pt.nx*de,te+.35,pt.pz+pt.nz*de,pt.yaw,.55,.75,Yt,Zt))}let we=et+2.6;f(j,ut.x+pt.nx*de,te,ut.z+pt.nz*de,pt.yaw,we,1,Yt,Zt),f(st,ut.x+pt.nx*Se,qt-.35,ut.z+pt.nz*Se,pt.yaw,we,.9,.45),ee++}}let W=P=>P.i>0?0:P.part.wallBot;if(!Me)for(let P of r.links)P.dist<.76||(P.prev||G(P,P.x,P.z,P.dist-.36,P.y,P.grounded,1.5,W(P.a),W(P.b)),P.next||Pt(P,P.x,P.z,P.dist-.5,P.y,1.5));if(!Gt&&isFinite(p)&&p>=3&&p<=7){let P=eb(i),U=t&&t.stage,X=U&&n?n(U.setback)-.6:1e9,dt=U&&n?n(U.setback+U.d)+.6:-1e9,$=U?U.w/2+.6:0,it=(mt,Dt,pt,et)=>{for(let yt=0;yt<_e.length;yt++){let nt=_e[yt];if(nt.nx*pt+nt.nz*et<.7)continue;let Nt=mt-nt.x,ut=Dt-nt.z,at=Math.abs(Nt*nt.nx+ut*nt.nz),Et=Math.abs(Nt*-nt.nz+ut*nt.nx);if(at<1.25&&Et<nt.hw+.3)return!0}return!1};for(let mt=0;mt<P.length;mt++){let Dt=P[mt],pt=P[(mt+1)%P.length],et=pt[0]-Dt[0],yt=pt[1]-Dt[1],nt=Math.hypot(et,yt);if(nt<.5)continue;let Nt=et/nt,at=-(yt/nt),Et=Nt,vt=(Dt[0]+pt[0])/2,tt=(Dt[1]+pt[1])/2;at*-vt+Et*-tt<0&&(at=-at,Et=-Et);let lt=Math.atan2(at,Et),kt=Math.max(1,Math.round(nt/5)),qt=nt/kt;for(let Zt=0;Zt<kt;Zt++){let Yt=(Zt+.5)/kt,te=Dt[0]+et*Yt-at*.32,de=Dt[1]+yt*Yt-Et*.32;if(Math.abs(te)<$&&de>X&&de<dt||it(te,de,at,Et)||!g(te,de,lt,qt/2-.04,.24,.1,p+1))continue;let Se=p+.44;if(f(x,te,Se/2,de,lt,qt+.25,Se,.28),f(_,te,p+.29,de,lt,qt+.25,.32,.34),ge(te,de,lt,Math.cos(lt),-Math.sin(lt),qt+.2,p+.45),Math.abs(at)>.3&&Math.abs(Et)>.3){let je=te-at*1.4,nn=de-Et*1.4;g(je,nn,lt,qt/2,1.1,p-.6,p+.4)&&f(B,je,p-.35,nn,lt,qt+1.2,.8,2.4)}}}}if(Qt){let P=Xt,U=Jt.walls,X=3,dt=P.chamfer||0,$=Math.floor((U.x-P.w/2+dt)/X),it=Math.floor((U.z-P.d/2+dt)/X),mt=p-.02;for(let Dt of[-1,1])for(let pt of[-1,1])for(let et=0;et<$;et++)for(let yt=0;yt<it;yt++){let nt=U.x-(et+.5)*X,Nt=U.z-(yt+.5)*X;nt-X/2+Nt-X/2<Qt+.6||g(Dt*nt,pt*Nt,0,X/2-.02,X/2-.02,mt-.7,mt+.2)&&f(B,Dt*nt,mt-.4,pt*Nt,0,X,.8,X)}}let It=!1;if(s>1.2&&u>12&&m){let P=[...y].sort((tt,lt)=>tt-lt),U=[...v].sort((tt,lt)=>tt-lt),X=[],dt=[];for(let tt=1;tt<P.length;tt++)P[tt]-P[tt-1]>=1.4&&X.push((P[tt]+P[tt-1])/2);for(let tt=1;tt<U.length;tt++)U[tt]-U[tt-1]>=2.2&&dt.push((U[tt]+U[tt-1])/2);let $=(tt,lt)=>tt.length?tt.reduce((kt,qt)=>Math.abs(kt-lt)<Math.abs(qt-lt)?kt:qt):lt,it=(i.floor&&i.floor.d||160)/2,mt=$(X,-20),Dt=$(X,20),pt=$(dt,h+(d-h)*.48),et=Math.min(d+3,it-3.5),yt=[[mt,pt],[Dt,pt],[mt,et],[Dt,et]];for(let[tt,lt]of yt)if(g(tt,lt,0,.55,.55,-.5,5)){for(let kt of[-.36,.36])for(let qt of[-.36,.36])f(ft,tt+kt,7.25,lt+qt,0,.12,14.5,.12);for(let kt of[4.5,9,13.8])f(ft,tt,kt,lt,0,.92,.11,.92);for(let kt=0;kt<6;kt++)f(Lt,tt,11.2+kt*.46,lt+.46,0,1,.38,.62,.18+kt*.03);f(q,tt,14.75,lt,0,.18,.18,.18)}let nt=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Nt=nt?nt.at[0]:0,ut=nt?n(nt.at[1]):Math.min(d+4.5,it-3.5),at=nt?nt.w-.6:9,Et=nt?nt.d-.4:5,vt=nt&&nt.h||3;g(Nt,ut,0,at/2+.2,Et/2+.2,-.5,vt+1)&&(It=!!nt,f(Ht,Nt,vt/2,ut,0,at,vt,Et),f(Ht,Nt,vt+.15,ut,0,at+.6,.24,Et+.4),f(re,Nt,Math.min(1.35,vt*.55),ut-(nt?Et/2-.1:1.6),0,Math.min(5.5,at*.72),.18,.35))}let V=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(V&&n&&!It){let[P,U]=[V.at[0],n(V.at[1])],{w:X,d:dt}=V;if(g(P,U,0,X/2,dt/2,-.5,1.4)){f(Ht,P,.08,U,0,X,.16,dt),f(Ht,P,.56,U-dt/2+.45,0,X*.86,.8,.7);for(let $ of[-1,1])f(Ht,P+$*X*.36,.7,U+dt/2-.35,0,X*.2,1.08,.55);for(let $ of[-.28,0,.28])f(Ht,P+$*X,1.12,U-dt/2+.4,0,.72,.34,.05),f(re,P+$*X,1.12,U-dt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let P=t.stage,U=Array.isArray(t.screens)?t.screens:[],X=16;for(let yt of U)Math.abs(yt.at[0])-yt.w/2<P.w/2+2&&(X=Math.max(X,yt.at[1]+yt.h/2+1));Gt||(X=Math.min(X,Ut(0,n(P.setback+P.d))-2.2));let dt=n(P.setback+3),$=n(P.setback+P.d-1.5),it=(dt+$)/2,mt=Math.max(2,Math.abs($-dt));f(zt,0,X+.3,$,0,P.w+2,.45,.45);for(let yt of[-1,1]){let nt=yt*(P.w*.38);if(f(zt,nt,X+.3,it,0,.42,.42,mt),!Gt){let Nt=Math.max(.5,Ut(nt,$)-(X+.5));f(zt,nt,X+.5+Nt/2,$,0,.09,Nt,.09)}}let Dt=Math.min(P.w*.44,(i.floor&&i.floor.w||54)*.36),pt=$-.3,et=Math.min(X-.5,14.5*Math.max(1,s*.85));for(let yt of[-1,1]){let nt=yt*Dt;if(!g(nt,pt,0,.85,.85,et-5.2,et+1))continue;f(zt,nt,et,pt,0,1.35,.22,.95);let Nt=Math.max(.3,X-et);f(zt,nt,et+Nt/2,pt,0,.1,Nt,.1);for(let ut=0;ut<8;ut++)f(Lt,nt,et-.45-ut*.42,pt+Math.pow(ut,1.4)*.03,0,1.25,.34,.72,.08+ut*.055)}}return{parapets:x,fascia:_,glassPanels:N,rails:C,posts:L,underWalls:k,pilasters:H,sideCaps:R,concourses:B,rearWalls:z,stairs:Z,strips:gt,vomTunnels:rt,vomHeaders:O,vomSigns:I,cols:_t,trusses:xt,canopies:j,canopyLips:st,darkMetal:ft,spkBoxes:Lt,beacons:q,fohParts:Ht,fohGlow:re,stageRig:zt}}var Nu=4;function bm({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:a=null,bowl:o=null}){let l=sb({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:o}),c=new He(1,1,1),u=new De(1,1,2,2);u.rotateX(Math.PI/2);{let T=u.attributes.position,f=new Float32Array(T.count*3);for(let x=0;x<T.count;x++){let _=T.getZ(x)+.5,N=Math.abs(T.getX(x))>.25?.9:1,C=(.68+.42*_)*N;f[x*3]=f[x*3+1]=f[x*3+2]=C}u.setAttribute("color",new On(f,3))}let p=new He(1,1,1),h=p.attributes.position,d=new Float32Array(h.count*3);for(let T=0;T<h.count;T++){let f=h.getY(T)>0?1.12:.42;d[T*3]=d[T*3+1]=d[T*3+2]=f}p.setAttribute("color",new On(d,3));let m=new yn({vertexColors:!0}),y=[qf(p,m,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),qf(p,m,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],Nu),qf(c,new en({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Xo(c,new en({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,Nu),Xo(c,new en({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let T of y)T&&i.add(T);let v=new en({color:"#247a58",toneMapped:!1}),g=Xo(c,v,l.vomSigns);g&&i.add(g);let w=new en({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),S=Xo(c,w,l.strips,Nu);S&&i.add(S),a||(a=new Sn,i.add(a));let M=[[c,new yn({color:"#5a606c"}),l.trusses],[u,new yn({color:"#505766",vertexColors:!0,side:Gn}),l.canopies],[c,new yn({color:"#3a3f4a"}),l.canopyLips]];for(let[T,f,x]of M){let _=Xo(T,f,x,Nu);_&&a.add(_)}return t.id==="taipei-dome"&&t.frames&&_m({scene:i,venue:t}),{ceilingGroup:a,stripsMat:S?w:null,exitMat:g?v:null}}var Zf=1024,$f=1024,rb={half:84.39/2,r:36.5,lane:1.22},ab={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},ob={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},lb={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},cb={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Yo=27.43,Kf=1.4;function Sm({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,a=s.d/2,o=s.chamfer||0,l=s.shape||[[-r+o,-a],[r-o,-a],[r,-a+o],[r,a-o],[r-o,a],[-r+o,a],[-r,a-o],[-r,-a+o]],c=new Jr;l.forEach(([S,M],T)=>T?c.lineTo(S,-M):c.moveTo(S,-M));let u=new po(c),p=u.attributes.position,h=u.attributes.uv,d=-r,m=r,y=-a,v=a;for(let S=0;S<p.count;S++)d=Math.min(d,p.getX(S)),m=Math.max(m,p.getX(S)),y=Math.min(y,p.getY(S)),v=Math.max(v,p.getY(S));for(let S=0;S<p.count;S++)h.setXY(S,(p.getX(S)-d)/(m-d),(p.getY(S)-y)/(v-y));let g=new Dn({color:"#c4c8d0",map:ub({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:d,x1:m,y0:y,y1:v}),roughness:.88,metalness:.04}),w=new he(u,g);return w.rotation.x=-Math.PI/2,w.raycast=()=>{},{mesh:w}}function ub({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:a,y0:o,y1:l}){let c=document.createElement("canvas");c.width=Zf,c.height=$f;let u=c.getContext("2d"),p=Zf/(a-r),h=$f/(l-o),d=R=>(R-r)*p,m=R=>(R+l)*h,y=-o,v=(R,B,z,Z,gt)=>{u.fillStyle=R,u.fillRect(d(B),m(z),(Z-B)*p,(gt-z)*h)},g=(R,B,z,Z,gt)=>{let rt=Math.max(1,Math.round(gt*p));u.fillStyle=R,u.fillRect(Math.round(d(B)-rt/2),m(z),rt,(Z-z)*h)},w=(R,B,z,Z,gt)=>{let rt=Math.max(1,Math.round(gt*h));u.fillStyle=R,u.fillRect(d(z),Math.round(m(B)-rt/2),(Z-z)*p,rt)},S=R=>{u.save(),u.setTransform(p,0,0,h,d(0),m(0)),R(),u.restore()},M=(R,B)=>S(()=>{u.beginPath(),s.forEach(([z,Z],gt)=>gt?u.lineTo(z,Z):u.moveTo(z,Z)),u.closePath(),u.lineJoin="round",u.strokeStyle=R,u.lineWidth=B*2,u.stroke()}),T={g:u,x0:r,x1:a,zMin:-l,zMax:y,rect:v,vLine:g,hLine:w,inMetres:S,strokePoly:M},f=i.floor.d/2,x=e&&e.stage,_=x&&n?n(x.setback+x.d):-f,N=x?x.w:24,C=(t||[]).filter(R=>R.kind==="floor"),L=null;if(C.length){L={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let R of C)L.x0=Math.min(L.x0,R.x),L.x1=Math.max(L.x1,R.x),L.z0=Math.min(L.z0,R.z),L.z1=Math.max(L.z1,R.z)}let k=hb(i);if(k==="hall"?pb(T):(k==="track"?mb(T,{...ob,...ab[i.id]}):vb(T,lb[i.id]??f*.78,cb[i.id]),L&&wm(T,"#3e414a",L.x0-Kf,_,L.x1+Kf,Math.min(y,L.z1+Kf),!0)),db(u),L){let R=Math.max(_+1.2,L.z0-.5);v("#262932",-N/2,_,N/2,R),w("#5a606e",R,-N/2,N/2,.12);let{x:B,w:z}=fb(C),Z=_+1,gt=Math.min(y,L.z1+3);v("#282b33",B-z/2,Z,B+z/2,gt);for(let rt of[-1,1])g("#6e6a56",B+rt*(z/2-.06),Z,gt,.1)}let H=new gn(c);return H.colorSpace=Qe,H.anisotropy=4,H}function hb(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function fb(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function Jf(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function db(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(Jf(t,1)*Zf),Math.floor(Jf(t,2)*$f),1+(t%3===0),1)}function wm({rect:i,vLine:t,hLine:e},n,s,r,a,o,l){let u="rgba(12,14,20,.34)",p="rgba(12,14,20,.55)";i(n,s,r,a,o);let h=Math.ceil((a-s)/2),d=Math.ceil((o-r)/2);for(let m=0;m<h;m++)for(let y=0;y<d;y++){let v=Jf(m+1,y+1)-.5,g=s+m*2,w=r+y*2;i(v>0?`rgba(255,255,255,${(v*.07).toFixed(3)})`:`rgba(0,0,0,${(-v*.2).toFixed(3)})`,g,w,Math.min(a,g+2),Math.min(o,w+2))}for(let m=1;m<h;m++)t(m%4?u:p,s+m*2,r,o,.05);for(let m=1;m<d;m++)e(m%4?u:p,r+m*2,s,a,.05);if(l){for(let m of[s,a])t("#2c2f37",m,r,o,.3);e("#2c2f37",o,s,a,.3)}}function pb(i){wm(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function mb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a},{lanes:o,pitch:l,track:c,line:u,outer:p,turf:h}){let{half:d,r:m,lane:y}=rb,v=g=>{i.beginPath(),i.moveTo(-g,-d),i.arc(0,-d,g,Math.PI,Math.PI*2),i.lineTo(g,d),i.arc(0,d,g,0,Math.PI),i.closePath()};r(p,t,n,e,s),a(()=>{v(m+o*y),i.fillStyle=c,i.fill(),i.strokeStyle=u,i.lineWidth=.14;for(let S=0;S<=o;S++)v(m+S*y),i.stroke();v(m-.3),i.clip();let g=26,w=(d+m)*2/g;for(let S=0;S<g;S++)i.fillStyle=h[S%2?0:1],i.fillRect(-m,-d-m+S*w,m*2,w+.1);l&&(i.beginPath(),i.rect(-m,-d-m,m*2,(d+m)*2),gb(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function gb(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function vb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a,strokePoly:o},l,{turf:c="#293832",warn:u="#3c3834"}={}){r(c,t,n,e,s);let p=6;for(let h=n,d=0;h<s;h+=p,d++)d%2&&r("rgba(0,0,0,.13)",t,h,e,Math.min(s,h+p));a(()=>{let h=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Yo*h,l-Yo*h),i.lineTo(0,l-Yo*h*2),i.lineTo(-Yo*h,l-Yo*h),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*h,l-130*h),i.lineTo(0,l),i.lineTo(130*h,l-130*h),i.stroke()}),o("#322f2c",4.7),o(u,4.5)}var jf=192,pa=72,xb=.69,Am=6.5,Tm="system-ui, -apple-system, sans-serif";function yb(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),a=e.get(r);a?a.push(s):e.set(r,[s])}return function(r,a,o,l,c,u,p){let h=Math.cos(o),d=Math.sin(o),m=Math.hypot(l,c)+.35;for(let y=Math.floor((r-m)/2);y<=Math.floor((r+m)/2);y++)for(let v=Math.floor((a-m)/2);v<=Math.floor((a+m)/2);v++)for(let g of e.get(n(y,v))||[]){if(g.y+2.1<=u||g.y>=p)continue;let w=g.x-r,S=g.z-a;if(Math.abs(w*h-S*d)<l+.23&&Math.abs(w*d+S*h)<c+.22)return!1}return!0}}function _b(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let o=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-o,nx:o,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let a=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,a),r.t1=Math.max(r.t1,a),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((o,l)=>o.y-l.y),r=1/0,a=-1/0;for(let o of s){r=Math.min(r,o.t0),a=Math.max(a,o.t1),o.width=o.t1-o.t0,o.mid=(o.t0+o.t1)/2;let l=o.sx/o.n,c=o.sz/o.n,u=o.mid-(l*o.ax+c*o.az);o.px=l+o.ax*u,o.pz=c+o.az*u}return{n:e,t0:r,t1:a,r0:s[0],rb:s[s.length-1]}})}function Mb({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,a=Math.max(1,Math.round(r/7.5)),o=r/a;for(let l=0;l<a;l++){let c=t-.21+(l+.5)*o-i.mid;if(Math.abs(c)>=(o+n)/2)continue;let u=i.px+i.ax*c+i.nx*.5,p=i.pz+i.az*c+i.nz*.5,h=o/2-.02;if(!(i.y<=Am&&s(u,p,i.yaw,h,.2,.2,i.y-.1))&&!s(u,p,i.yaw,h,.14,i.y-.2,i.y+1))return!1}return!0}function bb({seats:i,behind:t,big:e,openRoof:n}){let s=_b(i),r=yb(i),a=Math.sqrt(e),o=new Map;for(let l of s){let{n:c,r0:u}=l,{block:p,y:h,yaw:d,width:m}=u;if(t.has(p)||c<4||!(m>=2.2)||!(h>=.45))continue;let y=`${p}|${u.level}`,v=o.get(y);if(v&&v.width>=m)continue;let g=h<=Am,w=h+(g?.29:.12),S=Math.min(Math.max(1.15,m*.16),2.2*a),M=Math.min(g?.3:.62,.44*a);if(!Mb(l,S,r))continue;let T=xb;for(let{rb:_,t0:N,t1:C}of s){let L=_.nx*u.nx+_.nz*u.nz;if(L<.96)continue;let k=(N+C)/2-_.mid,H=_.px+_.ax*k-_.nx*.675-u.px,R=_.pz+_.az*k-_.nz*.675-u.pz,B=(H*_.nx+R*_.nz)/L+Math.sqrt(Math.max(0,1-L*L))/L*S/2;if(B+.02<=T||B>1.2||Math.abs(H*_.ax+R*_.az)>(C-N+1.02+S)/2)continue;let z=_.y+1.4,Z=n?Math.min(4.5,_.y+1.2):Math.min(6,_.y+2.4);if(z<=w-M/2||z-Z>=w+M/2)continue;let gt=C-N+1.02,rt=Math.max(1,Math.round(gt/7.5)),O=gt/rt;for(let I=0;I<rt;I++){let _t=(I+.5)*O-gt/2;if(Math.abs(_t+H*_.ax+R*_.az)>=(O+S)/2)continue;let xt=u.px+H+_.ax*_t-_.nx*.175,j=u.pz+R+_.az*_t-_.nz*.175;if(r(xt,j,_.yaw,O/2-.04,.25,z-Z,z+.2)){T=B+.02;break}}}let f=u.px+u.nx*T,x=u.pz+u.nz*T;r(f,x,d,S/2,.02,w-M/2,w+M/2)&&o.set(y,{block:p,yaw:d,width:m,x:f,y:w,z:x,w:S,h:M})}return[...o.values()]}function Sb(i,t,e,n){let s=document.createElement("canvas");s.width=e*jf,s.height=n*pa;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:o,w:l,h:c},u)=>{let p=pa*l/c;r.setTransform(jf/p,0,0,1,u%e*jf,Math.floor(u/e)*pa),r.fillStyle="#171b24",r.fillRect(0,0,p,pa),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,p-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,p-5,pa-5);let h=String(t&&t[o]||o),d=p-24,m=46;r.font=`700 ${m}px ${Tm}`;let y=r.measureText(h).width;y>d&&(m=Math.floor(m*d/y),r.font=`700 ${m}px ${Tm}`),r.fillStyle="#eef2f8",r.fillText(h,p/2,pa/2+3)});let a=new gn(s);return a.colorSpace=Qe,a.anisotropy=4,a}function Em({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let a=bb({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),o=a.length;if(!o)return{mesh:null};let l=Math.ceil(Math.sqrt(o)),c=Math.ceil(o/l),u=new Float32Array(o*3),p=new Float32Array(o),h=new Float32Array(o*2),d=new Float32Array(o*2);a.forEach((w,S)=>{u.set([w.x,w.y,w.z],S*3),p[S]=w.yaw,h.set([w.w,w.h],S*2),d.set([S%l,Math.floor(S/l)],S*2)});let m=new De(1,1),y=new Ni;y.index=m.index,y.setAttribute("position",m.getAttribute("position")),y.setAttribute("uv",m.getAttribute("uv")),y.setAttribute("aPos",new $e(u,3)),y.setAttribute("aYaw",new $e(p,1)),y.setAttribute("aSize",new $e(h,2)),y.setAttribute("aCell",new $e(d,2)),y.instanceCount=o;let v=new Te({uniforms:{uMap:{value:Sb(a,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Gn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new he(y,v);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var Qf=()=>{},Rm=4,ma=.25,wb=new K(0,1,0),Tb=new K(0,0,1);function Pm({scene:i,venue:t,roofY:e=(o,l)=>ha(t,o,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:a}){let o=t.shell||{},l=o.roof||{};if(l.open)return i.add(Ab(n,s)),{lightsMat:null};let c=o.walls.x,u=o.walls.z,p=o.plan||{shape:"rect"},h=o.structure||{type:"none"},d=o.finish||{},m={wx:c,wz:u,roof:l,plan:p,struct:h,finish:d,big:n,center:p.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:h.depth||2.4,yAt:e},y=Eb(m,a());y.raycast=Qf,i.add(y);let v=[],g=[];h.type==="trusses"?(m.profile==="flat"?Ub:Nb)(m,v,g):h.type==="trigrid"?Fb(m,v,g):h.type==="crossed"?Ob(m,v,g):h.type==="rings"?kb(m,v,g):(ga(m,g,12,p.r*.35),ga(m,g,18,p.r*.68));let w=g.length?new en({color:"#fff4e0",transparent:!0,opacity:.92}):null,S=[Rb(m),Cm(Db(),new yn({color:h.color||"#626873"}),v),Cm(new hn(.5,.5,1,12),w,g)];for(let M of S)M&&(M.raycast=Qf,M.layers.set(Rm),r.add(M));return{lightsMat:w}}function Ab(i,t){let e=[],n=210*i;for(let a=0;a<(t?180:320);a++){let o=Math.sin(a*12.9898)*43758.5453,l=Math.sin(a*78.233)*43758.5453,c=(o-Math.floor(o))*Math.PI*2,u=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(u)*n,Math.sin(u)*n+20,Math.sin(c)*Math.cos(u)*n)}let s=new pn;s.setAttribute("position",new Xe(e,3));let r=new cr(s,new Zr({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=Qf,r.layers.set(Rm),r}function Eb({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[a,o],profile:l,depth:c,yAt:u},p){let h=e.shape==="circle",d=e.r,m;h?m=Math.max(u(a,o),u(a+d,o),u(a,o+d))+1.5:(m=Math.max(u(i,t),u(0,0),u(i,0),u(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),p.repeat.set(h?Math.max(12,Math.round(2*Math.PI*d/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let y=new he(h?new hn(d,d,m,64,1,!0):new He(i*2,m,t*2),new Dn({color:h&&s.wall==="concrete"?"#56585e":"#4a4c52",map:p,roughness:.9,metalness:.05,side:Jn}));return y.position.set(h?a:0,m/2-.05,h?o:0),y}var Cb={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function Rb({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:a,profile:o,depth:l,yAt:c}){if(o==="cap"){let y=Cb[s.roof]||"#646874",v=n.type==="rings",g=new yn({color:y,vertexColors:!0,side:v?qe:Gn}),w=Pb(a,e.r+.5,c,v?(S,M,T)=>zb({plan:e,center:a,yAt:c},S,M,T):null);if(s.roof==="membrane"){let{pitch:S,offset:M}=Im(e,n),T=w.attributes.position,f=[];for(let x=0;x<T.count;x++){let _=T.getX(x)-a[0],N=T.getZ(x)-a[1];f.push((_+N)*Math.SQRT1_2/S-M,(N-_)*Math.SQRT1_2/S-M)}w.setAttribute("uv",new Xe(f,2)),g.map=Ib()}return new he(w,g)}let u=o==="flat",p=u?2:28,h=new De(i*2,t*2,p,p);if(h.rotateX(Math.PI/2),u){let y=new he(h,new yn({color:"#42464e",side:Gn}));return y.position.y=r.y0+(n.side==="above"?l:0)+.15,y}let d=h.attributes.position;for(let y=0;y<d.count;y++)d.setY(y,c(d.getX(y),d.getZ(y))+ma);if(h.computeVertexNormals(),s.roof!=="timber-louver")return new he(h,new yn({color:"#42464e",side:Gn}));let m=Lb();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new he(h,new yn({color:"#c4b4a0",map:m,side:Gn}))}function Pb([i,t],e,n,s){let o=[],l=[],c=[],u=(d,m,y)=>{o.push(d,n(d,m)+ma,m);let v=1.05-.33*(y/10);l.push(v,v,v)};u(i,t,0);for(let d=1;d<=10;d++)for(let m=0;m<48;m++){let y=m/48*Math.PI*2,v=e*d/10;u(i+Math.cos(y)*v,t+Math.sin(y)*v,d)}let p=(d,m)=>d?1+(d-1)*48+m%48:0;for(let d=0;d<10;d++)for(let m=0;m<48;m++){let y=p(d,m),v=p(d+1,m),g=p(d+1,m+1),w=p(d,m+1);c.push(y,v,g),d&&c.push(y,g,w)}s&&s(o,l,c);let h=new pn;return h.setAttribute("position",new Xe(o,3)),h.setAttribute("color",new Xe(l,3)),h.setIndex(c),h.computeVertexNormals(),h}function Ib(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=Math.min(a,127-a)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-o,4)-.17*Math.pow(1-l,4),u=Math.abs(a-128/2)<1||Math.abs(r-128/2)<1?.95:1,p=Math.round(255*c*u),h=(r*128+a)*4;n.data[h]=p,n.data[h+1]=p,n.data[h+2]=Math.round(p*.985),n.data[h+3]=255}e.putImageData(n,0,0);let s=new gn(t);return s.wrapS=s.wrapT=Pi,s.colorSpace=Qe,s.anisotropy=4,s}function Lb(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let a=Math.sin((r+1)*12.9898)*43758.5453,o=a-Math.floor(a);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*o)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new gn(i);return s.wrapS=s.wrapT=Pi,s.colorSpace=Qe,s.anisotropy=4,s}function Db(){let i=new He(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Cm(i,t,e){if(!e.length)return null;let n=new mn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function gi(i,t,e,n,s){let r=new K(...t),a=new K(...e),o=a.clone().sub(r),l=o.length();l<1e-4||(o.divideScalar(l),o.z<0&&o.negate(),i.push(new Pe().compose(r.add(a).multiplyScalar(.5),new Rn().setFromUnitVectors(Tb,o),new K(n,s,l))))}function td(i,t,e,n,s,r){let o=new K((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Pe().compose(new K(e,t(e,n)+s,n),new Rn().setFromUnitVectors(wb,o),new K(r,.08,r)))}function ga({center:[i,t],yAt:e,big:n},s,r,a){for(let o=0;o<r;o++){let l=(o+.5)/r*Math.PI*2;td(s,e,i+Math.cos(l)*a,t+Math.sin(l)*a,-.15,.9*n)}}function Nb({wx:i,wz:t,struct:e,big:n,yAt:s},r,a){let o=e.count||22,l=8,c=i-.6;for(let u=0;u<o;u++){let p=-t+3+(t*2-6)*u/(o-1),h=(d,m)=>{let y=-c+c*2*d/l;return[y,s(y,p)+m,p]};for(let d=0;d<=l&&(gi(r,h(d,-.25),h(d,.9),.2,.2),d!==l);d++)gi(r,h(d,-.25),h(d+1,-.25),.34,.16),gi(r,h(d,.9),h(d+1,.9),.3,.16);if(u%3===1)for(let d=-2;d<=2;d++)td(a,s,d/2*i*.74,p,-.32,.9*n)}}function Ub({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:a},o,l){let c=n.count||16,u=8,p=i-.5,h=.24,d=e.y0+h/2,m=e.y0+s;for(let y=0;y<c;y++){let v=-t+6+(t*2-12)*y/(c-1),g=(w,S)=>[-p+p*2*w/u,S,v];for(let w=0;w<=u&&(gi(o,g(w,d),g(w,m),.14,.14),w!==u);w++){gi(o,g(w,d),g(w+1,d),h,h),gi(o,g(w,m),g(w+1,m),h,h);let S=w%2===0;gi(o,g(w,S?d:m),g(w+1,S?m:d),.16,.16)}if(y%2===0)for(let w=0;w<6;w++)td(l,a,i*(-.85+.34*w),v,-.04,1.1*r)}}function Fb({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let l=t.rings||5,c=t.segments||24,u=i.r-.4,p=.2,h=(d,m)=>{let y=m/c*Math.PI*2,v=u*d/l,g=e+Math.cos(y)*v,w=n+Math.sin(y)*v;return[g,s(g,w)-.35,w]};for(let d=1;d<=l;d++)for(let m=0;m<c;m++){if(gi(a,h(d,m),h(d,m+1),p,p),gi(a,h(d-1,m),h(d,m),p,p),d===1)continue;let y=(d+m)%2;gi(a,h(d-1,m+y),h(d,m+1-y),p*.8,p*.8)}ga({center:[e,n],yAt:s,big:r},o,8,u*1.5/l),ga({center:[e,n],yAt:s,big:r},o,24,u*(l-1.5)/l)}function Im(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function Ob({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let{n:l,pitch:c}=Im(i,t),u=i.r-.4,p=t.thick,h=Math.SQRT1_2;for(let d=0;d<l;d++){let m=(d-(l-1)/2)*c,y=Math.sqrt(u*u-m*m),v=[-y];for(let g=0;g<l;g++){let w=(g-(l-1)/2)*c;Math.abs(w)<y-.5&&v.push(w)}v.push(y);for(let g of[1,-1]){let w=S=>{let M=e+(g>0?m-S:S-m)*h,T=n+(m+S)*h;return[M,s(M,T)+ma-p/2,T]};for(let S=1;S<v.length;S++)gi(a,w(v[S-1]),w(v[S]),p,p)}}ga({center:[e,n],yAt:(d,m)=>s(d,m)-p,big:r},o,36,i.r*.94)}var Bb=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Lm=.21,qo=48;function zb({plan:i,center:[t,e],yAt:n},s,r,a){let o=h=>n(t+h,e),l=(h,d,m,y,v,g)=>{let w=s.length/3;for(let S=0;S<qo;S++){let M=S/qo*Math.PI*2,T=Math.cos(M),f=Math.sin(M);s.push(t+T*h,d,e+f*h,t+T*m,y,e+f*m),r.push(v,v,v,g,g,g)}for(let S=0;S<qo;S++){let M=w+S*2,T=M+1,f=(S+1)%qo,x=w+f*2,_=x+1;a.push(M,T,_,M,_,x)}};for(let[h,d]of Bb){let m=h*i.r,y=d*i.r,v=o(y)-.45,g=v+(o(m)-o(y))*.45;l(m,g,y,v,2.9*.82,2.9),l(m,o(m)+ma,m,g,2.9*.3,2.9*.55),l(y,v,y,o(y)+ma,2.9*.6,2.9*.35)}let u=Lm*i.r,p=o(u)-.45;l(.02,p+1.1,u*.5,p+.8,2.9*.75,2.9*.85),l(u*.5,p+.8,u,p,2.9*.85,2.9),l(u,p,u,o(u)+ma,2.9*.6,2.9*.35)}function kb({plan:i,center:[t,e],yAt:n,big:s},r,a){let o=qo,l=(u,p,h)=>{let d=p/o*Math.PI*2,m=t+Math.cos(d)*u*i.r,y=e+Math.sin(d)*u*i.r;return[m,n(m,y)+h,y]};for(let[u,p]of[[Lm,.24],[.36,.405],[.525,.565]])for(let h=0;h<o;h++)gi(r,l(h%2?u:p,h,-.3),l(h%2?p:u,h+1,-.3),.22,.22);let c=[.7,.845,.99];for(let u=1;u<c.length;u++)for(let p=0;p<o;p++){let h=(u+p)%2;gi(r,l(c[u],p,-.45),l(c[u],p+1,-.45),.4,.4),gi(r,l(c[u-1],p+h,-.45),l(c[u],p+1-h,-.45),.36,.36)}ga({center:[t,e],yAt:(u,p)=>n(u,p)-.6,big:s},a,36,i.r*.712)}var Dm=.45,Hb=.3,Gb=6,Vb=new Kt("#15171c"),Wb=new Kt("#101824"),Xb=new Kt("#263850");function Yb(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,a]=s.c||e;for(let o of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/Gb)):1,c=s.w/s.r;for(let u=0;u<l;u++){let p=o*(s.a*Math.PI/180)+(s.curve?((u+.5)/l-.5)*c:0),h=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:h,h:s.h,pad:s.pad??Hb,single:l===1,yaw:p+Math.PI,x:r+Math.sin(p)*s.r,y:s.y0+s.h/2,z:a+Math.cos(p)*s.r})}}}return n}function qb(i){return new Pe().compose(new K(i.x,i.y,i.z),new Rn().setFromEuler(new Ii(0,i.yaw,0)),new K(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Dm))}function Nm({venue:i,ceilingGroup:t}){let e=Yb(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],a=(h,d,m)=>{h.applyMatrix4(d);let y=h.attributes.position,v=n.length/3;for(let g=0;g<y.count;g++){let w=m(y.getY(g));n.push(y.getX(g),y.getY(g),y.getZ(g)),s.push(w.r,w.g,w.b)}for(let g of h.index.array)r.push(v+g)},o=new K,l=new Kt;for(let h of e){a(new He(1,1,1),qb(h),()=>Vb),o.set(Math.sin(h.yaw),0,Math.cos(h.yaw)).multiplyScalar(Dm/2+.03);let d=new Pe().makeRotationY(h.yaw).setPosition(h.x+o.x,h.y,h.z+o.z);a(new De(h.w,h.h),d,m=>l.lerpColors(Wb,Xb,(m-h.y)/h.h+.5))}let c=new pn;c.setAttribute("position",new Xe(n,3)),c.setAttribute("color",new Xe(s,3)),c.setIndex(r);let u=new en({vertexColors:!0}),p=new he(c,u);return p.raycast=()=>{},p.layers.set(4),t.add(p),{boardsMat:u}}function Kb(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Um(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,a=new Map;for(let o of t){if(o.kind==="floor")continue;let l=r.get(o.block);l?(l[0]+=o.x,l[1]+=o.z,l[2]++):r.set(o.block,[o.x,o.z,1])}for(let[o,[l,c,u]]of r){let p=Math.abs(Math.atan2(l/u-n,c/u-s))*180/Math.PI;a.set(o,e.rules.find(h=>(!h.prefix||o.startsWith(h.prefix))&&(!h.a||p>=h.a[0]&&p<=h.a[1])))}return o=>{if(o.kind==="floor")return null;let l=a.get(o.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,u]=l.patch||[1,1];return l.colors[Math.floor(Kb(`${o.block}|${Math.floor(o.row/c)}|${Math.floor(o.num/u)}`)*l.colors.length)]}}var Zb={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Fm=new Kt("#f59e0b"),Ks=60,Uu=28,$b=new K(46,52,78),Jb=new K(0,4,-6),Fu=()=>{},Ko=new dn;function Bn(i,t,e,n=1,s=1,r=1,a=0,o=0){return Ko.position.set(i,t,e),Ko.rotation.set(o,a,0),Ko.scale.set(n,s,r),Ko.updateMatrix(),Ko.matrix.clone()}function Zs(i,t,e,n){if(!n.length)return;let s=new mn(t,e,n.length);n.forEach((r,a)=>s.setMatrixAt(a,r)),s.raycast=Fu,i.add(s)}function T3(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:a,area:o,screenText:l=null,reduce:c=!1,mobile:u=!1,arrive:p=!0,canvas:h=null,context:d=null,initialSeat:m=null,initialEye:y=1.55,initialStand:v=!0,initialCompare:g=null,onPick:w,onZoom:S,onContextLost:M=null,onContextRestored:T=null}={}){let f=e.venues&&e.venues[t.id]||{},x=new Set(f.behind||[]),_=o?o.z0:-t.floor.d/2,N=_>-t.floor.d/2+.5,C=A=>_+A,L=((e.venues||{})[t.id]||{}).partition,k=L!=null?C(L):null,H=o?o.z1:t.floor.d/2,R=H-_,B=k!=null||N,z=Math.max(1,t.shell.walls.x/57),Z=!B||z>1,gt=Z?$b.clone().multiplyScalar(z>1?z*1.1:1):new K(t.shell.walls.x*.9,R*.42,H-R*.05),rt=Z?Jb.clone().multiplyScalar(z):new K(0,0,_+R*.45),O=a||e.screens||[],I=(A,F=0)=>new K(A[0],A[1]+F,C(A[2])),_t={antialias:!u,alpha:!0,powerPreference:"high-performance"};h&&d&&(_t.canvas=h,_t.context=d);let xt=new _u(_t);xt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let j=Math.min(devicePixelRatio||1,u?1.5:2),st=j;xt.setPixelRatio(st),xt.outputColorSpace=Qe,xt.toneMapping=To,xt.toneMappingExposure=1.12,xt.domElement.setAttribute("aria-hidden","true"),xt.domElement.tabIndex=-1,i.prepend(xt.domElement);let ft=new or,Lt=t.shell.roof.open?"#090f1d":"#15161a";ft.background=new Kt(Lt),ft.fog=new Ja(Lt,90*z,220*z);let q=new Hn(50,1,m?.2:1.5,500*z);q.position.copy(gt),q.lookAt(rt);let Ht=new vo("#fff3e2","#a89f92",1.6);ft.add(Ht);let re=new ea("#fff6ea",1.4);re.position.set(-30,60,40),ft.add(re);let zt=new ea("#7cc8ff",1.2);zt.position.set(0,20,-40),ft.add(zt);let Jt=t.floor,{mesh:Wt}=Sm({venue:t,seats:n,prod:e,zStage:C});ft.add(Wt);let Ut=t.shell.plan||{},[Gt,oe]=Ut.center||[0,0],ce=Math.max(t.shell.walls.x,(Ut.r||0)+Math.abs(Gt))+4,jt=Math.max(t.shell.walls.z,(Ut.r||0)+Math.abs(oe))+4,ee=new he(new De(ce*2,jt*2),new yn({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));ee.rotation.x=-Math.PI/2,ee.position.y=-.02,ft.add(ee);let $t=t.shell.walls.x,me=t.shell.walls.z,ie=t.shell.roof,_e=(A,F)=>ha(t,A,F),J=new Sn;ft.add(J);let Me=Pm({scene:ft,venue:t,roofY:_e,big:z,mobile:u,ceilingGroup:J,wallPanelTexture:lS}),{boardsMat:ge}=Nm({venue:t,ceilingGroup:J});{let A=new yn({color:"#121829"}),F=new yn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),ht=t.shell.dropWalls;if(ht)for(let ot of ht.z){if(k!=null&&ot>=k-.5||N&&ot<=_+.5)continue;let Tt=_e(0,ot),At=new he(new He($t*2,Tt-ht.y,.4),F);At.position.set(0,(Tt+ht.y)/2,ot),ft.add(At)}if(N){let ot=ie.open||!!Jt.shape,Tt=ot?Math.min(e.stage.header?e.stage.header.y:28,_e(0,_)):_e(0,_),At=new he(new De(ot?Math.min($t*2,e.stage.w):$t*2,Tt),new yn({color:"#05070c"}));At.position.set(0,Tt/2,_),ft.add(At)}if(k!=null){let ot=_e(0,k),Tt=new he(new De($t*2,ot),A);Tt.rotation.y=Math.PI,Tt.position.set(0,ot/2,k),ft.add(Tt)}}let fe=new dn,Vt=t.id==="taipei-dome"&&t.frames?null:Iu(n);{let A=Vt?Vt.treads:gm(n),F=new He(1,1,1);{let ot=F.attributes.position,Tt=new Float32Array(ot.count*3);for(let At=0;At<ot.count;At++){let Bt=ot.getY(At)>0?ot.getZ(At)>0?1.15:.6:.25;Tt[At*3]=Tt[At*3+1]=Tt[At*3+2]=Bt}F.setAttribute("color",new Xe(Tt,3))}let ht=new mn(F,new yn({color:"#6b6e76",vertexColors:!0}),A.length);A.forEach((ot,Tt)=>{fe.position.set(ot.x,ot.y,ot.z),fe.rotation.set(0,ot.yaw,0),fe.scale.set(ot.w,ot.h,ot.d),fe.updateMatrix(),ht.setMatrixAt(Tt,fe.matrix)}),ft.add(ht)}let{stripsMat:St,exitMat:Xt}=bm({scene:ft,venue:t,prod:e,seats:n,zStage:C,big:z,ceilingGroup:J,bowl:Vt}),Qt=sS(),D=new yn({color:"#ffffff",vertexColors:!0}),b=[],G=new Array(n.length),ct=new Array(n.length),Q=new Map,Pt=ct,Ot="level",Mt=Um(t,n),Rt=null;{let A=new Map,F=(ot,Tt)=>{let At=ot+(Tt?"|b":""),Bt=A.get(At);return Bt||(Bt=new Kt(Zb[ot]||"#556"),Tt&&Bt.multiplyScalar(.45),A.set(At,Bt)),Bt},ht=Array.from({length:9},()=>[]);for(let ot=0;ot<n.length;ot++){let Tt=n[ot];ht[Tt.kind==="floor"?0:1+(Math.floor((Math.atan2(Tt.x,Tt.z)+Math.PI)/(Math.PI*2)*8)&7)].push(ot)}for(let ot of ht){let Tt=ot.length;if(!Tt)continue;let At=new mn(Qt,D,Tt),Bt=At.instanceMatrix.array,le=new Uint32Array(Tt);for(let Ee=0;Ee<Tt;Ee++){let ze=ot[Ee],Ue=n[ze],Ae=Ee*16,xn=Math.cos(Ue.yaw),Ke=Math.sin(Ue.yaw);Bt[Ae]=xn,Bt[Ae+1]=0,Bt[Ae+2]=-Ke,Bt[Ae+3]=0,Bt[Ae+4]=0,Bt[Ae+5]=1,Bt[Ae+6]=0,Bt[Ae+7]=0,Bt[Ae+8]=Ke,Bt[Ae+9]=0,Bt[Ae+10]=xn,Bt[Ae+11]=0,Bt[Ae+12]=Ue.x,Bt[Ae+13]=Ue.y,Bt[Ae+14]=Ue.z,Bt[Ae+15]=1;let tn=F(Ue.kind==="floor"?"1F":Ue.level,x.has(Ue.block));At.setColorAt(Ee,tn),le[Ee]=ze,G[ze]={mesh:At,localIdx:Ee},Q.set(Ue,ze),ct[ze]=tn}At.instanceMatrix.needsUpdate=!0,At.instanceColor&&(At.instanceColor.needsUpdate=!0),At.computeBoundingBox(),At.computeBoundingSphere(),At.frustumCulled=!0,At.layers.set(4),At.userData.globalIndices=le,ft.add(At),b.push(At)}}let Ft=new Sn;Ft.visible=!1,ft.add(Ft);let W=!1;function It(){if(W)return;W=!0;let A=new Map;for(let F=0;F<n.length;F++){let ht=n[F],ot=A.get(ht.block);ot||(ot={n:0,x:0,y:0,z:0,floor:ht.kind==="floor"},A.set(ht.block,ot)),ot.n++,ot.x+=ht.x,ht.y>ot.y&&(ot.y=ht.y),ot.z+=ht.z}A.size&&Ft.add(jb(A,t.names))}let V=e.stage,P=new Sn;ft.add(P);let U=oS();U.repeat.set(Math.max(4,Math.round(V.w/4)),Math.max(2,Math.round(V.d/4)));let X=new Dn({color:"#1a2030",map:U,roughness:.16,metalness:.62}),dt=new he(new He(V.w,V.h,V.d),X);dt.position.set(0,V.h/2,C(V.setback+V.d/2)),P.add(dt);let $=X0(),it={uVidCol:{value:new Kt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},mt=new Te({uniforms:{...$,...it},...mi,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),Dt=new he(new De(V.w*.98,V.d*.96),mt);Dt.rotation.x=-Math.PI/2,Dt.position.set(0,V.h+.016,C(V.setback+V.d/2)),Dt.raycast=Fu,P.add(Dt);let pt=new De(1,1),et={value:new Kt("#5fd4ff")};function yt(A,F=1,ht=.65){let ot=new Te({uniforms:{...$,uMap:{value:A},uRimCol:et,uOp:{value:F},uRim:{value:ht},uStep:{value:[1/(A.image?A.image.width:160),1/(A.image?A.image.height:180)]}},transparent:!0,depthWrite:!1,side:qe,vertexShader:`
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
        }`}),Tt=new he(pt,ot);return Tt.raycast=Fu,Tt.frustumCulled=!1,Tt}let nt={guitar:null,bass:null,list:[]};{let A=new Dn({color:"#10141f",roughness:.65,metalness:.25}),F=new He(.95,.36,.55),ht=C(V.setback+V.d-.7),ot=V.w>45?8:6,Tt=[];for(let ze=0;ze<ot;ze++)Tt.push(Bn(((ze+.5)/ot-.5)*(V.w*.72),V.h+.18,ht,1,1,1,0,.28));Zs(P,F,A,Tt);let At=e.cage&&e.cage.baseH?e.cage:null,Bt=C(V.setback+Math.min(V.d-2,At?At.at[2]-V.setback+At.d/2+1.4:V.riser?(V.riser.z||0)+V.riser.d+2.2:V.d*.55)),le=At?Math.max(At.w*.76,8.6):Math.min(V.w*.36,14),Ee=[["guitar",-le],["drums",-le*.34],["bass",le*.34],["keys",le]];for(let[ze,Ue]of Ee){let Ae=yt(cS(ze),.9,.55);Ae.scale.set(ze==="drums"?2.1:1.4,1.95,1),Ae.position.set(Ue,V.h+.98,Bt),P.add(Ae);let xn={role:ze,mesh:Ae,x:Ue,z:Bt,baseRim:.55};nt.list.push(xn),(ze==="guitar"||ze==="bass")&&(nt[ze]=xn)}}let Nt=Em({scene:ft,venue:t,seats:n,behind:x,big:z,U:$});$.uFog.value=.011,$.uCen.value=[0,7],$.uReduce.value=c?1:0;let ut=Z0($);ut.uniforms.uBarHalfW.value=V.w*.5;let at=new he(new He(V.w,.14,.06),ut);at.position.set(0,V.h-.08,C(V.setback+V.d)+.03),P.add(at);let Et={front:C(V.setback+V.d),top:V.h,truss:16,back:H,width:t.floor.w,cage:I(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},vt=nm({renderer:xt,scene:ft,U:$,reduce:c,mobile:u,seats:n,stage:Et}),tt=V.riser;if(tt){let A=V.setback+(tt.z||0),F=new he(new He(tt.w,tt.h,tt.d),X);F.position.set(0,V.h+tt.h/2,C(A+tt.d/2)),P.add(F);let ht=new he(new De(tt.w,tt.h));vt.add(ht,"riser",{w:tt.w,h:tt.h,x:0,y:V.h+tt.h/2}),ht.position.set(0,V.h+tt.h/2,C(A+tt.d)+.03),P.add(ht);for(let ot of tt.boxes||[]){let Tt=A+(ot.z==null?(tt.d-ot.d)/2:ot.z)+ot.d/2,At=V.h+tt.h,Bt=new he(new He(ot.w,ot.h,ot.d),X);Bt.position.set(ot.x,At+ot.h/2,C(Tt)),P.add(Bt);let le=new he(new De(ot.w,ot.h));vt.add(le,"box",{w:ot.w,h:ot.h,x:ot.x,y:At+ot.h/2}),le.position.set(ot.x,At+ot.h/2,C(Tt+ot.d/2)+.03),P.add(le)}}for(let[A,F,ht,ot]of V.hang||[]){let Tt=new he(new He(ht,ot,1.2),new yn({color:"#07090f"}));Tt.position.set(A,F+ot/2,C(V.setback+1)),P.add(Tt)}let lt=e.cage,kt=I(lt.at),qt=new Sn;qt.position.copy(kt),P.add(qt);let Zt=new Dn({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),Yt=new ta("#5fd4ff",16,95*z,1.35);Yt.position.set(kt.x,kt.y+3.2,kt.z+5),ft.add(Yt);let te=Math.min(34,Math.max(18,R*.42)),de={uVidCol:{value:new Kt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},Se=new Te({uniforms:{...$,...de},transparent:!0,depthWrite:!1,blending:Mn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),we=new he(new De(V.w*1.45,te),Se);we.rotation.x=-Math.PI/2,we.position.set(0,.025,C(V.setback+V.d)+te/2-1),ft.add(we);{let A=2*(lt.w+lt.d),F=lt.bars,ht=new hn(lt.bar,lt.bar,lt.h,6),ot=[];if(lt.shape==="round")for(let Tt=0;Tt<F;Tt++){let At=Tt/F*Math.PI*2;ot.push(Bn(Math.cos(At)*lt.w/2,lt.h/2,Math.sin(At)*lt.d/2))}else for(let Tt=0;Tt<F;Tt++){let At=Tt/F*A,Bt,le;At<lt.w?(Bt=-lt.w/2+At,le=-lt.d/2):(At-=lt.w)<lt.d?(Bt=lt.w/2,le=-lt.d/2+At):(At-=lt.d)<lt.w?(Bt=lt.w/2-At,le=lt.d/2):(At-=lt.w,Bt=-lt.w/2,le=lt.d/2-At),ot.push(Bn(Bt,lt.h/2,le))}if(Zs(qt,ht,Zt,ot),lt.shape==="round"){if(lt.baseH){let Bt=new Te({uniforms:{...$},side:qe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),le=new he(new hn(lt.w/2,lt.w/2,lt.baseH,48,1,!0),Bt);le.position.y=-lt.baseH/2,qt.add(le);let Ee=new he(new hn(lt.w/2,lt.w/2,.08,48),X);Ee.position.y=-.04,qt.add(Ee)}if(lt.ledMesh){let Bt=new Te({uniforms:{...$},transparent:!0,depthWrite:!1,side:qe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
            }`}),le=new he(new hn(lt.w/2-.03,lt.w/2-.03,lt.h,48,1,!0),Bt);le.position.y=lt.h/2,le.renderOrder=2,qt.add(le)}let Tt=Math.max(2,Math.round(lt.h/2.2)+1),At=lt.ledMesh?Array.from({length:Tt},(Bt,le)=>le===0?.04:le===Tt-1?lt.h:le/(Tt-1)*lt.h):[.04,lt.h];for(let Bt of At){let le=new he(new hn(lt.w/2,lt.w/2,Bt===lt.h||Bt<.1?.12:.04,40,1,!0),Zt);le.position.y=Bt,qt.add(le)}}else{let Tt=[];for(let At of[.04,lt.h])for(let[Bt,le,Ee,ze]of[[lt.w,.08,0,-lt.d/2],[lt.w,.08,0,lt.d/2],[.08,lt.d,-lt.w/2,0],[.08,lt.d,lt.w/2,0]])Tt.push(Bn(Ee,At,ze,Bt,.08,le));Zs(qt,new He(1,1,1),Zt,Tt)}if(lt.roof==="flat"){let Tt=new he(lt.shape==="round"?new hn(lt.w/2,lt.w/2,.04,32).toNonIndexed():new De(lt.w,lt.d),new en({color:"#101522",transparent:!0,opacity:.6,side:qe}));lt.shape!=="round"&&(Tt.rotation.x=-Math.PI/2),Tt.position.y=lt.h,qt.add(Tt)}var je=iS(),nn=nS(),Ye=new Di(new Si({map:je,color:"#5fd4ff",transparent:!0,opacity:.55,blending:Mn,depthWrite:!1,toneMapped:!1}));Ye.scale.set(2.8,3.2,1),Ye.position.set(0,1.25,-.05),qt.add(Ye);var an=yt(nn,1,.85);an.scale.set(1.25,2.1,1),an.position.set(0,1.05,0),an.renderOrder=1,qt.add(an);var Yn=new Te({uniforms:{...$,uCol:{value:new Kt("#7cc8ff")},uI:{value:.22}},...mi,vertexShader:`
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
        }`}),E=new he(new so(lt.w*.75,12,24,1,!0),Yn);E.position.set(0,6,0),qt.add(E)}let Y=null,Ct=[],bt=rS(),wt=new Kt("#1d222c"),se=new Kt("#8892a6"),xe=new Kt("#6e788e"),ae=new hr({matcap:bt,color:wt}),ue=new hr({matcap:bt,color:se}),be=new en({color:"#28324a"}),Ie=je,Oe=[],ve=[],Ve=[];for(let A of O){let F=I(A.at),ht=(A.yaw||0)*Math.PI/180,ot=Math.sin(ht),Tt=Math.cos(ht);if(Oe.push(Bn(F.x-ot*.24,F.y,F.z-Tt*.24,A.w+.28,A.h+.28,.36,ht)),A.w>=4.5){let Ue=Math.min(9,Math.max(2,Math.round(A.w/2.6)));for(let Ae=0;Ae<Ue;Ae++){let xn=((Ae+.5)/Ue-.5)*(A.w*.92),Ke=F.x+Tt*xn-ot*.48,tn=F.z-ot*xn-Tt*.48;Oe.push(Bn(Ke,F.y,tn,.14,A.h+.16,.24,ht))}for(let Ae of[-A.h*.32,A.h*.32])Oe.push(Bn(F.x-ot*.52,F.y+Ae,F.z-Tt*.52,A.w*.96,.16,.18,ht))}for(let Ue of[-1,1])for(let Ae of[-1,1]){let xn=F.x+Tt*(Ue*(A.w/2+.12))-ot*.18,Ke=F.z-ot*(Ue*(A.w/2+.12))-Tt*.18;ve.push(Bn(xn,F.y+Ae*(A.h/2+.12),Ke,.28,.28,.44,ht))}let At=A.feed==="penlight",Bt=At?tS($,Qb(A.w/A.h,l),A.w/A.h,c):void 0,le=new he(new De(A.w,A.h),Bt);At||vt.add(le,A.role||(A.feed==="cam"?"side":A.w/A.h<.3?"strip":"wall"),{w:A.w,h:A.h,x:F.x,y:F.y}),le.position.copy(F),le.rotation.y=ht,ft.add(le),At&&!Y&&(Y={sc:A,mesh:le,pos:F,art:le.material});let Ee=F.y+A.h/2+.34;ve.push(Bn(F.x-ot*.22,Ee,F.z-Tt*.22,A.w+.48,.24,.46,ht)),ve.push(Bn(F.x-ot*.22,Ee+.24,F.z-Tt*.22,A.w+.32,.14,.34,ht));let ze=Math.max(.55,A.w*.34);for(let Ue of[-1,1]){let Ae=F.x+Tt*(Ue*ze)-ot*.24,xn=F.z-ot*(Ue*ze)-Tt*.24;if(ie.open){let Ke=F.y+A.h/2;if(Ke>.4){let tn=F.x+Tt*(Ue*ze)-ot*.58,Fe=F.z-ot*(Ue*ze)-Tt*.58;ve.push(Bn(tn,Ke/2,Fe,.38,Ke,.38,ht))}}else{Oe.push(Bn(Ae,Ee+.54,xn,.46,.52,.42,ht));let tn=_e(Ae,xn)-(Ee+.78);tn>.4&&Ve.push(Bn(Ae,Ee+.78+tn/2,xn,1,tn,1))}}if(A.w>=3&&A.h>=2.5){let Ue=new en({map:Ie,color:"#3898e8",transparent:!0,opacity:.06,blending:Mn,depthWrite:!1,side:qe,toneMapped:!1}),Ae=new he(new De(A.w*1.48,A.h*1.42),Ue);Ae.position.set(F.x-ot*.52,F.y,F.z-Tt*.52),Ae.rotation.y=ht,Ae.layers.set(2),ft.add(Ae),Ct.push({mat:Ue,isMain:A.feed==="penlight"})}}Zs(ft,new He(1,1,1),ae,Oe);let Tn=(A,F,ht,ot,Tt)=>n.some(At=>At.kind!=="floor"&&At.y<Tt&&At.x>A-.4&&At.x<F+.4&&At.z>ht-.4&&At.z<ot+.4),Ne=C(V.setback+V.d),cn=[2.5,5.5,8.5],An=Ne-1.2,ye=[-1,1].map(A=>{let F=A*(V.w/2+1.2);return Tn(F-.5,F+.5,An-.5,An+.5,V.h+10)?A*(V.w/2-.8):F});for(let A of ye){let F=Math.abs(A)>V.w/2?0:V.h,ht=V.h+9.1;for(let ot of[-.28,.28])ve.push(Bn(A,(F+ht)/2,An+ot,.07,ht-F,.07));for(let ot=F+.6;ot<ht;ot+=1.1)ve.push(Bn(A,ot,An,.05,.05,.56))}Zs(ft,new He(1,1,1),ue,ve),Zs(ft,new hn(.04,.04,1,5),be,Ve);let bn=new Sn;bn.visible=!1,ft.add(bn);let Je=V.w+4,$i=aS(Je),Nn=new hr({matcap:bt,color:xe,alphaMap:$i,alphaTest:.45,side:qe}),Qn=Math.max(16,...O.filter(A=>Math.abs(A.at[0])-A.w/2<V.w/2+2).map(A=>A.at[1]+A.h/2+1));Et.truss=Qn;let Oi=new he(new He(Je,.65,.65),Nn);Oi.position.set(0,Qn+.3,C(V.setback+3)),P.add(Oi);let Ji=new he(new He(Je,.52,.52),Nn);Ji.position.set(0,Qn+.35,Ne-.3),P.add(Ji);let Be=V.w>=50?5:3,Un=Qn+.45,ui=Ne+2.2,un=Math.min(8.5,V.w*.16),Pn=[],oi=[],va=[];for(let A=0;A<Be;A++){let F=Be>1?A/(Be-1)*2-1:0,ht=F*(V.w*.38),ot=Math.min(ie.open?Un+1.2:_e(ht,ui)-1.2,Un+Math.abs(F)*.35),Tt=ui+(1-Math.abs(F))*1.1,At=-F*.22;Pn.push({x:ht,y:ot,z:Tt,yaw:At,w:un}),oi.push(Bn(ht,ot+.24,Tt,un,.34,.42,At));let Bt=new he(new He(un*.94,.1,.06),ut);if(Bt.position.set(ht,ot+.04,Tt+.22),Bt.rotation.y=At,Bt.raycast=Fu,P.add(Bt),ie.open){let le=Math.max(1.2,Tt-(Ne-.3));oi.push(Bn(ht,ot+.35,(Tt+Ne-.3)/2,.22,.24,le))}else for(let le of[-1,1]){let Ee=ht+Math.cos(At)*le*(un*.36),ze=Tt-Math.sin(At)*le*(un*.36),Ue=_e(Ee,ze)-(ot+.4);Ue>.5&&va.push(Bn(Ee,ot+.4+Ue/2,ze,1,Ue,1))}}if(ie.open){let A=Qn+.35;for(let F of[-1,1])oi.push(Bn(F*(V.w/2+.4),A/2,Ne-.3,.38,A,.38)),oi.push(Bn(F*(V.w/2+.4),Qn+.35,(C(V.setback+3)+Ne-.3)/2,.32,.34,Math.abs(Ne-.3-C(V.setback+3))))}if(Zs(P,new He(1,1,1),ue,oi),Zs(P,new hn(.035,.035,1,5),be,va),V.header){let A=C(V.setback+(V.header.z||1.8)),F=V.header.y||Qn-.2,ht=new he(new He(V.header.w,.36,.42),ue);ht.position.set(0,F+.22,A),P.add(ht);let ot=new he(new He(V.header.w,.16,.08),ut);ot.position.set(0,F,A+.24),P.add(ot)}let Bm=u?10:14,Ou=new he(new De(1,1),$0($,Bm,[V.w-2,V.h*.8]));Ou.scale.set(V.w-2,V.h*.8,1),Ou.position.set(0,V.h/2,Ne+.04),bn.add(Ou);let Zo=Y?Y.sc.w:20,Bu=Y?Y.pos.y+Y.sc.h/2:12.6,zm=Y?Y.pos.z:C(1);Y&&($.uCen.value=[Y.pos.x,Y.pos.y]);let km=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let A of V.panels===!1?[]:[-1,1]){let F=Zo/2+.8;for(let[ht,ot,Tt]of km){let At=A*(F+ht/2),Bt=zm-.4-Tt;if(Tn(At-ht/2,At+ht/2,Bt-.2,Bt+.2,Bu+ot))break;let le=ie.open?Bu+ot:Math.min(Bu+ot,_e(At,Bt)-1),Ee=new he(new De(1,1));vt.add(Ee,"panel",{w:ht,h:le-V.h,x:At,y:(V.h+le)/2,group:"panels"}),Ee.scale.set(ht,le-V.h,1),Ee.position.set(At,(V.h+le)/2,Bt),bn.add(Ee),F+=ht+.4}}vt.finalize();let xa=new ta("#5fd4ff",0,145*z,1.4);xa.position.set(0,Math.min(20,Qn+2),Ne+Math.min(18,R*.2)),ft.add(xa);let Hm=[[-(V.w/2-1.5),1],[V.w/2-1.5,1],[-(V.w/2-6),1],[V.w/2-6,1],[-(Zo/2+1),0],[Zo/2+1,0]],zu=im($,Hm.map(([A,F])=>({x:A,y:V.h+(!F&&tt&&Math.abs(A)<tt.w/2+.5?tt.h:0),z:F?Ne-1:C(V.setback+1),sx:F?2.2:1.8,sy:F?10:8})));zu.visible=!1,bn.add(zu);let ku=u?Be*2:Be*3,As=om(bn,$,u?{truss:8,pod:ku,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:ku,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:u?1:2,reduce:c}),Gm=lt.at[2]-lt.d/2,Vm=Math.min(1/0,...(tt&&tt.boxes||[]).map(A=>Math.abs(A.x)-A.w/2-.2)),Wm=C(Math.min(V.setback+1.2,Gm-.35)),hS=Math.min(lt.w/2+2.2,Vm,tt?tt.w/2-.4:1/0),Hu=[];if(tt){let A=V.setback+(tt.z||0);Hu.push({x0:-tt.w/2,x1:tt.w/2,z0:C(A),z1:C(A+tt.d),y:V.h+tt.h})}Hu.push({x0:-V.w/2,x1:V.w/2,z0:C(V.setback),z1:Ne,y:V.h});let Xm=new K(kt.x,kt.y+lt.h+1.2,kt.z),$o=Math.max(1,Math.round(ku/Be));As.beams.forEach(A=>{let{kind:F,i:ht,n:ot}=A.userData,Tt=(ht-(ot-1)/2)/Math.max(1,(ot-1)/2);if(F==="truss")A.position.set(Tt*(V.w/2),Qn,Ne-.3);else if(F==="pod"){let At=Math.min(Be-1,Math.floor(ht/$o)),Bt=$o>1?ht%$o/($o-1)*2-1:0,le=Pn[At];A.position.set(le.x+Math.cos(le.yaw)*Bt*(le.w*.38),le.y,le.z-Math.sin(le.yaw)*Bt*(le.w*.38))}else if(F==="mh")A.position.set(Tt*(V.w/2-1.4),V.h+.14,Ne+.08);else if(F==="up")A.position.set(Tt*(V.w/2-.8),.16,Ne+.55);else if(F==="back"){let At=Math.max(1,ot/2),Bt=ht>=At,le=At>1?ht%At/(At-1):.5,Ee=Math.min(V.w*.42,Math.max(Zo*.46,lt.w*.7)),ze=V.w/2-.6,Ue=(Bt?1:-1)*(Ee+le*Math.max(1.5,ze-Ee));A.position.set(Ue,.16,Ne+.95)}else if(F==="boom")A.position.set(ye[ht%2],V.h+cn[Math.floor(ht/2)],An);else{let At=Math.min(H-6,me-4),Bt=(ht?1:-1)*Math.min(30,$t-8);A.position.set(Bt,Math.min(20,_e(Bt,At)-2),At)}}),As.placeLenses();let ed=Ut.shape==="circle"&&Ut.r?{x:$t,z:me,r:Ut.r-2,cx:Gt,cz:oe}:{x:$t,z:me},vr=cm({scene:ft,stage:P,U:$,st:V,mainScreen:Y,cagePos:kt,front:Ne,trussY:Qn,zBack:H,venue:t,seats:n,fxCfg:f.fx,roofY:ie.open?null:_e,roofBounds:ed,mobile:u,reduce:c,silhouetteTex:nn,glowTex:je}),as=hm({scene:ft,camera:q,U:$,st:V,front:Ne,trussY:Qn,zBack:H,venue:t,towers:[...ye.flatMap(A=>[4,7].map(F=>[A,V.h+F,An+.3])),...Pn.map(A=>[A.x,A.y-.05,A.z+.25])],backHaze:{x:kt.x,y:kt.y,z:Wm+.12,w:Math.max(7,lt.w*1.45),h:Math.max(5.5,lt.h*1.15)},mobile:u,reduce:c,glowTex:je}),$s=K0(xt,{mobile:u}),hi=Om.default.createLighting({reduce:c}),Ym=new Kt("#ffb45e"),Jo=new Kt,qm=Math.min(V.w*.3,lt.w/2+7),Km=C(V.setback+Math.min(V.d-2,lt.at[2]-V.setback+lt.d/2+1.4)),jo=-99,xr=99,Gu=0,vn=1,nd=1,vi=!1,Vu=null,Wu=-1,Xu=u?1:2,os=0,zn=Xu,Js=null,ya=!1;function id(A){let F=Y0($,A&&A.length?A:["#02b4f5","#f8fafc"]);ut.uniforms.uMono.value=new Set(F.map(ht=>ht.toLowerCase())).size<2?1:0,As.setColors(F)}id(["#02b4f5","#f8fafc"]);function Zm(A){let F=c?0:A*2,ht=F-Math.floor(F);return{t:A,swing:F,amp:.42,hit:c?0:Math.exp(-ht*3.2),raise:.35,colIdx:Math.floor(F/2),bright:1,clap:0,clapPulse:0,jump:0}}let $m=new Kt("#fff3e2"),Jm=new Kt("#7f93d8"),jm=new Kt("#a89f92"),Qm=new Kt("#1d202b"),tg=new Kt(ie.open?"#090f1d":"#15161a"),eg=new Kt("#020308"),ng=new Kt("#c8b078"),ig=new Kt("#f5c86b"),sg=new Kt("#247a58"),rg=new Kt("#34e09e"),ag=new Kt("#ff6b2b"),sd=new Kt("#101c32"),fi=new Kt,rd=new Kt,og=new Kt,We={active:!1,c1:new Kt("#02b4f5"),c2:new Kt("#5fd4ff"),hex1:null,hex2:null,luma:.6,vivid:!1},Qo={},tl={};function lg(A,F,ht){if(!A){We.active=!1,We.vivid=!1,We.hex1=We.hex2=null,de.uVidMix.value=0,it.uVidMix.value=0;return}We.active=!0,We.c1.setRGB(A[0],A[1],A[2]),F?We.c2.setRGB(F[0],F[1],F[2]):We.c2.copy(We.c1),We.luma=wn.clamp(ht??.6,0,1),We.c1.getHSL(Qo),We.c2.getHSL(tl);let ot=tl.l>Qo.l?We.c2:We.c1,Tt=tl.l>Qo.l?tl:Qo;We.vivid=Tt.s>.52&&Tt.l>.24&&We.luma>.24,We.hex1="#"+ot.getHexString(),We.hex2="#"+(ot===We.c2?We.c1:We.c2).getHexString(),de.uVidCol.value.copy(ot),de.uVidMix.value=1,de.uVidLuma.value=We.luma,it.uVidCol.value.copy(ot),it.uVidMix.value=1,it.uVidLuma.value=We.luma}function cg(A,F){vn+=(nd-vn)*Math.min(1,F*(c?60:2.5)),Ht.intensity=.18+2.1*vn,Ht.color.copy(Jm).lerp($m,vn),Ht.groundColor.copy(Qm).lerp(jm,vn),Me&&Me.lightsMat&&(Me.lightsMat.opacity=.05+.87*vn),ge&&ge.color.setScalar(.1+.9*vn),St&&(St.color.copy(ig).lerp(ng,vn),St.opacity=.72-.47*vn),Xt&&Xt.color.copy(rg).lerp(sg,vn),$.uHouse.value=vn,re.intensity=1.4*vn,ft.background.copy(eg).lerp(tg,vn),ft.fog.color.copy(ft.background);let ht=.32+.68*vn;if(ae.color.copy(wt).multiplyScalar(ht),ue.color.copy(se).multiplyScalar(ht),Nn.color.copy(xe).multiplyScalar(ht),Y){let Fe=Wu<0?1:Math.min(1,(A-Wu)/900),En=vi&&!c&&Fe<1?Fe<.35?Math.floor(Fe*26)%2?.85:.12:.35+.65*(Fe-.35)/.65:.22+.78*(1-vn),ni=vi&&Fe>=1?Math.max(En,1-vn*.78):En;Y.art.uniforms&&Y.art.uniforms.uLvl?Y.art.uniforms.uLvl.value=ni:Y.art.color&&Y.art.color.setScalar(ni),vt.setLevel(ni)}if(Rs>=0&&Ju(F),Zu.visible=!(In==="over"&&Ot!=="level"&&!vi),bn.visible=Sa.visible=vi||vn<.98,!bn.visible){zt.color.set("#7cc8ff"),zt.intensity=.45,Yt.color.set("#5fd4ff"),Yt.intensity=14,xa.intensity=0,et.value.set("#5fd4ff"),Zt.emissive.copy(sd),Zt.emissiveIntensity=.24,Yn.uniforms.uCol.value.set("#7cc8ff"),Yn.uniforms.uI.value=.22,Ye.material.color.set("#5fd4ff"),Ye.material.opacity=.45,an.position.set(0,1.05,0),an.scale.set(1.25,2.1,1);let Fe=.055*(.4+.6*vt.level());for(let En of Ct)En.mat.color.set("#3898e8"),En.mat.opacity=Fe;vr.update(F,vi,null,vn),as.update(F,!1,null,{house:vn,mode:In,cmp:fn,pr:st}),Js=null,os=0,hi.reset(),$.uWarmHeat.value=0,$.uStrobeK.value=0,$.uBlackout.value=0,$.uHdr.value=0,ya&&In==="seat"&&on&&!kn&&!li&&(ya=!1,Ls()),In!=="ado"&&(an.visible=!0,Ye.visible=!0),vt.update(A,F,null,!1);return}let ot=A/1e3,Tt=Vu&&Vu(ot)||Zm(ot);Js=Tt,q0($,Tt),vt.update(A,F,Tt,vi),Tt.fire?(jo=Tt.t,xr=.02,os=Math.max(os,.95)):jo>Tt.t+.5?(jo=-99,xr=99):xr<3&&(xr+=F),os=Math.max(0,os-F*1.9),Gu=Tt.t,zu.visible=sm($,xr);let At=We.active?{active:!0,c1:We.hex1,c2:We.hex2,luma:We.luma,vivid:We.vivid}:null,Bt=hi.step(Tt,vt.currentSeg(),$.uFireK.value,F,At);vr.update(F,vi,Tt,vn,Bt.laserGain,Bt),as.update(F,vi,Tt,{house:vn,mode:In,cmp:fn,pr:st,light:Bt}),ut.uniforms.uBarMode.value=Bt.barMode||0,ut.uniforms.uBarAccent.value.set(Bt.c2||"#eef6ff");for(let Fe of nt.list){let En=Bt.solo<0&&Fe.role==="guitar"||Bt.solo>0&&Fe.role==="bass";Fe.mesh.material.uniforms.uRim.value=En?1.45:Fe.baseRim}if(In!=="ado"){let Fe=!vr.isRoam();an.visible=Fe,Ye.visible=Fe}let le=$.uFireK.value,Ee=Tt.hit||0,ze=Tt.raise||0,Ue=We.active?.8+Math.min(.38,We.luma*.68):1;fi.copy($.uC1.value),Bt.c1?(rd.set(Bt.c1),fi.copy(rd),We.active&&fi.lerp(We.c2,.2)):We.active&&fi.lerp(We.c2,.45),fi.lerp(ag,le*.78),et.value.copy(fi);let Ae=1-vn,xn=Bt.blackout?.12:.42+Bt.energy,Ke=Bt.blinderThermal;$.uStageCol.value.copy(fi),$.uWarmHeat.value=Ke,$.uBeamSweep.value=Bt.sweep,$.uStrobeK.value=Bt.strobe,$.uBlackout.value=Bt.blackout,Jo.copy(fi).lerp(Ym,Math.min(.82,Ke*1.15)),Ht.groundColor.lerp(Jo,Ae*(.24+Ee*.14+le*.32)*Math.min(1,xn)),Ht.color.lerp(Jo,Ae*(.16+Ee*.1+le*.22+Ke*.2)*Math.min(1.2,xn)),Ht.intensity+=Ae*((Ee*.08+ze*.05+le*.14)*Ue*xn+Ke*.12),zt.color.copy(fi),zt.intensity=(.95+Ee*.95+ze*.55+le*1.4)*Ue*xn,Yt.color.copy(fi),Yt.intensity=(18+Ee*18+ze*10+le*28)*Ue*xn,xa.color.copy(Jo),xa.intensity=Ae*((11+Ee*12+ze*7+le*22)*Ue*xn+Ke*34+Bt.strobe*14),Zt.emissive.copy(sd).lerp(fi,.55+Ee*.35+le*.4),Zt.emissiveIntensity=(.42+Ee*.45+ze*.22+le*.75)*Ue*xn,Bt.c2||Bt.c1?Yn.uniforms.uCol.value.copy(og.set(Bt.c2||Bt.c1)):Yn.uniforms.uCol.value.copy(We.active?We.c2:fi),Yn.uniforms.uI.value=Bt.cageCone*(.85+Ee*.35+le*.4)*Ue,Ye.material.color.copy(fi),Ye.material.opacity=(.12+Bt.back*.62+Ee*.2+le*.3)*Math.min(1.25,Ue)*(Bt.blackout?.2:1);let tn=vt.level();for(let Fe of Ct)Fe.mat.color.copy(Fe.isMain&&We.active?We.c1:fi),Fe.mat.opacity=((Fe.isMain?.24:.28)*tn+Ee*.14+ze*.07+le*.12)*Ue;if(!c){let Fe=Math.sin(Tt.swing*Math.PI*.5)*(.06+ze*.05),En=Ee*.055+(Tt.jump||0)*Math.abs(Math.sin(Tt.swing*Math.PI))*.14;an.position.set(Fe,1.05+En,0),an.scale.set(1.25*(1+Ee*.025),2.1*(1+Ee*.03),1),Ye.position.set(Fe,1.25+En,-.05)}As.update(Tt,{light:Bt,dt:F,floorY:0,decks:Hu,apex:Xm,roofY:ie.open?null:_e,roofBounds:ed,follow:(Fe,En,ni)=>Bt.solo<0&&nt.guitar?ni.set(nt.guitar.x+Math.sin(En.t*.4+Fe.userData.ph)*.5,V.h+1,nt.guitar.z):Bt.solo>0&&nt.bass?ni.set(nt.bass.x+Math.sin(En.t*.4+Fe.userData.ph)*.5,V.h+1,nt.bass.z):ni.set((Fe.userData.i?1:-1)*qm+Math.sin(En.t*.21+Fe.userData.ph)*1.2,V.h+.9,Km+Math.sin(En.t*.17+Fe.userData.ph)*.6)})}let Yu=1280,_a=new en({color:0,transparent:!1,opacity:0,blending:_s,fog:!1}),Ma="art",ti=null,Es=null,qu=0,Cs=null,ad=new Pe,od=new Pe,ld=new Pe,ug=new Pe,cd=new K;function hg(){ti||(ti=document.createElement("div"),ti.className="venue-css3d",ti.setAttribute("aria-hidden","true"),Object.assign(ti.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(ti,xt.domElement))}function fg(A,F={}){if(!Y)return;let{sc:ht,mesh:ot}=Y;if(Es&&(Es.remove(),Es=null),Ma=A,A==="video"&&F.el){hg();let Tt=F.el;qu=Math.round(Yu*ht.h/ht.w),Object.assign(Tt.style,{position:"absolute",left:"0",top:"0",width:Yu+"px",height:qu+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),ti.appendChild(Tt),Es=Tt,ot.material=_a,ti.hidden=!1}else ti&&(ti.hidden=!0),A==="lyrics"?(Cs||(Cs=eS(ht.w/ht.h)),Cs.draw(F),ot.material=Cs.material):ot.material=Y.art}function dg(){let{sc:A,mesh:F}=Y,ht=i.clientWidth,ot=i.clientHeight;F.updateMatrixWorld(),q.updateMatrixWorld(),cd.setFromMatrixPosition(q.matrixWorld).applyMatrix4(ug.copy(F.matrixWorld).invert());let Tt=cd.z>.05;if(F.material=Tt?_a:Y.art,!Tt||!ht||!ot){Es.style.visibility="hidden";return}ad.set(A.w/Yu,0,0,-A.w/2,0,-A.h/qu,0,A.h/2,0,0,1,0,0,0,0,1),ld.set(ht/2,0,0,ht/2,0,-ot/2,0,ot/2,0,0,1,0,0,0,0,1),od.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse).multiply(F.matrixWorld).multiply(ad).premultiply(ld);let At=od.elements;At[2]=0,At[6]=0,At[10]=1,At[14]=0,Es.style.transform="matrix3d("+At.map(Bt=>+Bt.toPrecision(9)).join(",")+")",Es.style.visibility="visible"}function pg(A){Ma==="lyrics"&&Cs&&Cs.draw(A)}let Bi=[];for(let A=0;A<n.length;A++)x.has(n[A].block)||Bi.push(A);let Ku=u?6e3:3e4,ud=u?14:22,hd=ud*ud,mg=u?16:36,ba=Math.min(Ku,Bi.length),zi=Xf({aBase:3,aSeed:4,aMeta:2},ba),yr=Xf({aSeed:4},ba);yr.setAttribute("aBase",zi.attributes.aBase),yr.setAttribute("aMeta",zi.attributes.aMeta);let Zu=new he(zi,dm($,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),Sa=new he(yr,pm($,{billboard:!0,near:[.45,.95]}));Zu.frustumCulled=Sa.frustumCulled=!1,Sa.renderOrder=2,Sa.visible=!1,ft.add(Zu,Sa);let _r=A=>{let F=Math.imul(A^2654435769,2246822507);return F^=F>>>13,F=Math.imul(F,3266489909),F^=F>>>16,(F>>>0)/4294967296};Bi.sort((A,F)=>_r(A*7+5)-_r(F*7+5));let $u=0,Rs=-1,fd=!1,wa=null,gg=7e3;function Ju(A=0){let F=$u;if(Rs>=0&&!c&&!vi){Rs+=Math.max(0,A)*1e3;let ht=Math.min(1,Rs/gg);F=Math.round($u*(1-Math.pow(1-ht,2))),ht>=1&&(Rs=-1)}else Rs=-1;zi.instanceCount=yr.instanceCount=F}function vg(A,F){let ht=$.uSkipA.value,ot=$.uSkipB.value;A?(ht[0]=A.x,ht[1]=A.y,ht[2]=A.z):ht[0]=ht[1]=ht[2]=1e9,F?(ot[0]=F.x,ot[1]=F.y,ot[2]=F.z):ot[0]=ot[1]=ot[2]=1e9}function el(A,F){vg(A,F);let ht=Bi.length>Ku;if(fd){if(!ht||!A&&!wa)return;if(A&&wa){let Ke=A.x-wa[0],tn=A.z-wa[1];if(Ke*Ke+tn*tn<mg)return}}fd=!0,wa=A?[A.x,A.z]:null;let ot=zi.attributes.aBase.array,Tt=zi.attributes.aSeed.array,At=zi.attributes.aMeta.array,Bt=yr.attributes.aSeed.array,Ee=Math.max(.05,(Ku-(u?600:2800))/Math.max(1,Bi.length)),ze=A?A.x:0,Ue=A?A.z:0,Ae=0,xn=(Ke,tn)=>{let Fe=r?r[Ke]:1.65,En=Fe/1.65,ni=_r(Ke*3+1),ah=_r(Ke*3+2),Pd=tn.row+tn.num,Id=Ae*2,oh=Ae*3,Ds=Ae*4;ot[oh]=tn.x,ot[oh+1]=tn.y,ot[oh+2]=tn.z,At[Id]=tn.yaw,At[Id+1]=Fe,Tt[Ds]=ni,Tt[Ds+1]=Pd,Tt[Ds+2]=ah,Tt[Ds+3]=En,Bt[Ds]=ni,Bt[Ds+1]=Pd,Bt[Ds+2]=ah,Bt[Ds+3]=.7+ah*.2,Ae++};if(ht&&A){for(let Ke=0;Ke<Bi.length&&Ae<ba;Ke++){let tn=Bi[Ke],Fe=n[tn],En=Fe.x-ze,ni=Fe.z-Ue;En*En+ni*ni<hd&&xn(tn,Fe)}for(let Ke=0;Ke<Bi.length&&Ae<ba;Ke++){let tn=Bi[Ke],Fe=n[tn],En=Fe.x-ze,ni=Fe.z-Ue;En*En+ni*ni<hd||_r(tn)<Ee&&xn(tn,Fe)}}else for(let Ke=0;Ke<Bi.length&&Ae<ba;Ke++){let tn=Bi[Ke],Fe=n[tn];ht&&_r(tn)>=Ee||xn(tn,Fe)}$u=Ae,Ju(0),zi.attributes.aBase.needsUpdate=!0,zi.attributes.aSeed.needsUpdate=!0,zi.attributes.aMeta.needsUpdate=!0,yr.attributes.aSeed.needsUpdate=!0}p&&(Rs=0);let ki=new Sn,dd=new he(new hn(.25,.25,30,12,1,!0),new en({color:"#f59e0b",transparent:!0,opacity:.35,blending:Mn,depthWrite:!1,toneMapped:!1}));dd.position.y=15,ki.add(dd);let pd=new he(new hn(.9,.9,.06,24),new en({color:"#f59e0b",toneMapped:!1}));pd.position.y=.05,ki.add(pd),ki.visible=!1,ft.add(ki);let fn=null,ji=new Hn(50,1,.2,500*z),js=ki.clone(!0);js.traverse(A=>{A.material&&(A.material=A.material.clone(),A.material.color.set("#5fd4ff"))}),js.traverse(A=>A.layers.set(1)),q.layers.enable(1),q.layers.enable(2),ji.layers.enable(2),q.layers.enable(4),ji.layers.enable(4),ft.add(js);let Ta=()=>i.clientHeight>i.clientWidth*1.05,ei=new wu(q,xt.domElement);ei.target.copy(rt),ei.enableDamping=!0,ei.dampingFactor=.08,ei.minDistance=12,ei.maxDistance=170*z,ei.maxPolarAngle=Math.PI/2-.04,ei.update();let In="over",on=null,Qs=-1,Mr=1.55,tr=0,Ps=0,xi=Ks,nl=0,kn=null,ls=new K(...s.cage),ju=kt.clone().add(new K(0,1.5,0)),md=80,Qu=()=>In==="ado"?ju.clone():new K(on.x,on.y+Mr,on.z),Is=()=>In==="seat"||In==="ado",er=()=>In==="ado"?md:Ks,il=()=>Is()?+(er()/xi).toFixed(2):1,cs=null,xg=()=>{let A=(fn&&!Ta()?i.clientWidth/2:i.clientWidth)*cs.mm;return wn.clamp(wn.radToDeg(2*Math.atan(A/2/cs.dist)),3,er())},th=()=>{cs&&(cs=null,sl=null)},sl=null;function Ei(){cs&&Is()&&(xi=xg());let A=q.aspect||1,F=Is()?xi:62;q.near=In==="over"?1.5:.2,q.fov=Math.min(80,wn.radToDeg(2*Math.atan(Math.tan(wn.degToRad(F)/2)/A))),q.updateProjectionMatrix();let ht=il();S&&ht!==sl&&(sl=ht,S(ht,!!cs))}function yg(){return new K(Math.sin(tr)*Math.cos(Ps),Math.sin(Ps),Math.cos(tr)*Math.cos(Ps))}function rl(A){let F=A.clone().sub(q.position);tr=Math.atan2(F.x,F.z),Ps=Math.atan2(F.y,Math.hypot(F.x,F.z))}let _g=A=>Math.atan2(Math.sin(A),Math.cos(A));function al(){let A=_g(tr-nl),F=wn.degToRad(150);tr=nl+wn.clamp(A,-F,F),Ps=wn.clamp(Ps,-wn.degToRad(60),wn.degToRad(60))}function Ls(A=0,F=0,ht=0){let ot=Qu();A&&(ot.y+=A),q.position.copy(ot);let Tt=tr+F,At=Ps+ht;q.lookAt(ot.x+Math.sin(Tt)*Math.cos(At),ot.y+Math.sin(At),ot.z+Math.cos(Tt)*Math.cos(At))}function eh(A,F,ht){let ot=q.position.clone(),Tt=q.position.clone().add(q.getWorldDirection(new K).multiplyScalar(20));if(c){q.position.copy(A),q.lookAt(F),ht();return}let At=ot.clone().lerp(A,.5),Bt=new K(At.x*.5,Math.max(ot.y,A.y)+Math.min(30,ot.distanceTo(A)*.35),At.z*.5);kn={t0:performance.now(),dur:1200,fromPos:ot,toPos:A,fromLook:Tt,toLook:F,ctrl:Bt,done:ht}}function Mg(A){let F=Math.min(1,(A-kn.t0)/kn.dur),ht=F<.5?4*F*F*F:1-Math.pow(-2*F+2,3)/2,ot=kn.fromPos.clone().lerp(kn.ctrl,ht),Tt=kn.ctrl.clone().lerp(kn.toPos,ht);if(q.position.copy(ot.lerp(Tt,ht)),q.lookAt(kn.fromLook.clone().lerp(kn.toLook,ht)),F>=1){let At=kn.done;kn=null,At()}}function ol(A){an.visible=A,Ye.visible=A,E.visible=A}function bg(A={}){li=null,In="ado",Aa(!1),ei.enabled=!1,Ft.visible=!1,J&&(J.visible=!0),Nt&&Nt.mesh&&(Nt.mesh.visible=!0),ki.visible=!!on,ol(!1),nl=0,xi=md;let F=on?new K(on.x,on.y+1,on.z):new K(0,6,H),ht=()=>{q.position.copy(ju),rl(F),al(),Ls(),Ei()};A.fly?eh(ju,F,ht):ht()}let li=null;function Sg(A,F,ht){let ot=A.map(Bt=>new K(Bt.at[0],Bt.at[1]+F,Bt.at[2])),Tt=[0];for(let Bt=1;Bt<ot.length;Bt++)Tt.push(Tt[Bt-1]+ot[Bt].distanceTo(ot[Bt-1]));let At=Tt[Tt.length-1];In="walk",Aa(!1),kn=null,ei.enabled=!1,Ft.visible=!1,J&&(J.visible=!0),Nt&&Nt.mesh&&(Nt.mesh.visible=!0),ki.visible=!0,ol(!0),xi=Ks,Ei(),li={P:ot,cum:Tt,L:At,t0:performance.now(),speed:Math.max(3,At/14),done:ht,look:null},vd(li.t0)}function gd(A){let{P:F,cum:ht}=li,ot=1;for(;ot<F.length-1&&ht[ot]<A;)ot++;let Tt=ht[ot]>ht[ot-1]?(A-ht[ot-1])/(ht[ot]-ht[ot-1]):1;return F[ot-1].clone().lerp(F[ot],wn.clamp(Tt,0,1))}function vd(A){let F=li,ht;if(c){let le=Math.min(F.P.length-1,Math.floor((A-F.t0)/1200));ht=F.cum[le]}else ht=Math.min(F.L,(A-F.t0)/1e3*F.speed);let ot=gd(ht),Tt=gd(Math.min(F.L,ht+5)).setY(ot.y),At=wn.clamp(1-(F.L-ht)/6,0,1),Bt=Tt.distanceTo(ot)<.3?ls.clone():Tt.lerp(ls,At*At);F.look=F.look?F.look.lerp(Bt,c?1:.12):Bt,q.position.copy(ot),q.lookAt(F.look),ht>=F.L&&(!c||A-F.t0>=1200*F.P.length)&&xd()}function xd(){let A=li&&li.done;li=null,ll({fly:!1}),A&&A()}function ll(A={}){li=null,ol(!0),In="seat",Aa(!1),ei.enabled=!1,Ft.visible=!1,J&&(J.visible=!0),Nt&&Nt.mesh&&(Nt.mesh.visible=!0),ki.visible=!1,nl=on.yaw;let F=Qu(),ht=()=>{q.position.copy(F),rl(ls),al(),Ls(),Ei()};xi=Ks,A.fly?eh(F,ls,ht):ht()}function wg(A={}){li=null,ol(!0),In="over",Aa(!0),It(),Ft.visible=!0,J&&(J.visible=!1),Nt&&Nt.mesh&&(Nt.mesh.visible=!1),ki.visible=!!on,Ei();let F=gt.clone(),ht=rt.clone();if(on){let Tt=new K(on.x,on.y,on.z),At=new K(on.x-ls.x,0,on.z-ls.z).normalize();F=Tt.clone().add(At.multiplyScalar(22)).add(new K(0,24,0)),ht=Tt.clone().lerp(ls,.45)}let ot=()=>{q.position.copy(F),ei.target.copy(ht),ei.enabled=!0,ei.update()};A.fly?(ei.enabled=!1,eh(F,ht,ot)):ot()}let yd=new Kt("#ffffff");function _d(A){if(Qs>=0&&G[Qs]){let F=G[Qs];F.mesh.setColorAt(F.localIdx,Pt[Qs]||ct[Qs]),F.mesh.instanceColor.needsUpdate=!0}if(Qs=A,A>=0&&G[A]){let F=G[A];F.mesh.setColorAt(F.localIdx,Ot==="level"?Fm:yd),F.mesh.instanceColor.needsUpdate=!0}}function Aa(A){Ot==="level"&&Md(A||!Mt?ct:Rt=Rt||Tg())}function Tg(){let A=new Map;return n.map((F,ht)=>{let ot=Mt(F);if(!ot)return ct[ht];let Tt=x.has(F.block),At=Tt?ot+"|b":ot;return A.has(At)||A.set(At,new Kt(ot).multiplyScalar(Tt?.45:1)),A.get(At)})}function Md(A){if(A!==Pt){Pt=A;for(let F=0;F<n.length;F++){let{mesh:ht,localIdx:ot}=G[F];ht.setColorAt(ot,F===Qs?Ot==="level"?Fm:yd:A[F])}for(let F of b)F.instanceColor.needsUpdate=!0}}function Ag(A,F){Ot=F?A||"custom":"level",F?Md(F.map((ht,ot)=>ht?new Kt(ht):ct[ot])):Aa(In==="over")}let di=xt.domElement,Hi=new Map,Gi=null,cl=0,bd=Ks,Ea=!1;di.addEventListener("pointerdown",A=>{if(li){xd();return}if(Hi.set(A.pointerId,{x:A.clientX,y:A.clientY}),Hi.size===1&&!Ea)Gi={x:A.clientX,y:A.clientY,t:performance.now(),moved:!1};else if(Hi.size>=2){Ea=!0,Gi&&(Gi.moved=!0);let[F,ht]=[...Hi.values()];cl=Math.hypot(F.x-ht.x,F.y-ht.y),bd=xi}Is()&&di.setPointerCapture(A.pointerId)}),di.addEventListener("pointermove",A=>{let F=Hi.get(A.pointerId);if(!F)return;let ht=A.clientX-F.x,ot=A.clientY-F.y;if(F.x=A.clientX,F.y=A.clientY,Gi&&Math.hypot(A.clientX-Gi.x,A.clientY-Gi.y)>6&&(Gi.moved=!0),!Is()||kn)return;if(Hi.size===2){Ea=!0;let[At,Bt]=[...Hi.values()],le=Math.hypot(At.x-Bt.x,At.y-Bt.y);cl>0&&le>0&&(th(),xi=wn.clamp(bd*cl/le,Uu,er()),Ei());return}let Tt=wn.degToRad(q.fov)/(fn&&Ta()?di.clientHeight/2:di.clientHeight);tr+=ht*Tt,Ps+=ot*Tt,al(),Ls()});let Sd=A=>{Hi.delete(A.pointerId),Hi.size<2&&(cl=0),!Ea&&Hi.size===0&&Gi&&!Gi.moved&&performance.now()-Gi.t<500&&A.type==="pointerup"&&Eg(A),Hi.size||(Gi=null,Ea=!1)};di.addEventListener("pointerup",Sd),di.addEventListener("pointercancel",Sd),di.addEventListener("wheel",A=>{Is()&&(A.preventDefault(),th(),xi=wn.clamp(xi*Math.exp(A.deltaY*.0015),Uu,er()),Ei())},{passive:!1});let nh=new _o,wd=new ne;nh.layers.enable(4);function Eg(A){let F=di.getBoundingClientRect(),ht=(A.clientX-F.left)/F.width,ot=(A.clientY-F.top)/F.height;if(fn)if(Ta()){if(ot>.5)return;ot*=2}else{if(ht>.5)return;ht*=2}wd.set(ht*2-1,-ot*2+1),nh.setFromCamera(wd,q);let Tt=nh.intersectObjects(b,!1)[0],At=Tt&&Tt.instanceId!=null?Tt.object.userData.globalIndices[Tt.instanceId]:-1;At>=0&&w&&w(n[At])}function Cg(){let A=i.clientWidth,F=i.clientHeight;return Ta()?{a:[0,F/2,A,F/2],b:[0,0,A,F/2]}:{a:[0,0,A/2,F],b:[A/2,0,A/2,F]}}function Rg(){let{a:A,b:F}=Cg();xt.setScissorTest(!0),q.aspect=A[2]/A[3],Ei(),xt.setViewport(...A),xt.setScissor(...A),xt.render(ft,q),ji.aspect=F[2]/F[3],ji.fov=Math.min(80,wn.radToDeg(2*Math.atan(Math.tan(wn.degToRad(Ks)/2)/ji.aspect))),ji.updateProjectionMatrix(),xt.setViewport(...F),xt.setScissor(...F),xt.render(ft,ji),xt.setScissorTest(!1),xt.setViewport(0,0,i.clientWidth,i.clientHeight)}function ul(){fn&&(ji.position.set(fn.seat.x,fn.seat.y+Mr,fn.seat.z),ji.lookAt(ls))}function nr(){let A=i.clientWidth,F=i.clientHeight;!A||!F||(xt.setSize(A,F,!1),$s.resize(Math.round(A*st),Math.round(F*st)),q.aspect=A/F,Ei())}let Td=new ResizeObserver(nr);Td.observe(i),nr();let ih=!1,hl=!1,fl=!1,dl=!0,Vi=0,sh=0,rh=0,pl=0,ml=90,Ca=performance.now(),Ad=new IntersectionObserver(A=>{dl=A[0].isIntersecting,dl&&!Vi&&Ra()});Ad.observe(i);function Ra(){if(Vi=0,!ih||hl||fl||!dl||document.hidden)return;let A=performance.now(),F=A-Ca;if(Ca=A,cg(A,Math.min(.1,Math.max(0,F)/1e3)),kn)Mg(A);else if(li)vd(A);else if(In==="over")ei.update();else if(In==="seat"&&on&&vi&&!c&&Js){let ht=A/1e3,ot=Js.hit||0,Tt=Js.raise||0,At=Math.sin(ht*1.15)*.0022+Math.sin(ht*2.7)*9e-4,Bt=Math.sin(ht*1.75)*.014+ot*.012+(Js.jump||0)*Math.abs(Math.sin(Js.swing*Math.PI))*.045,le=os>.01?os*os:0,Ee=At+(le?Math.sin(ht*48)*.009*le:0),ze=Math.cos(ht*.92)*.0016+ot*.0018*(.5+Tt*.5)+(le?Math.cos(ht*54)*.008*le:0);Ls(Bt,Ee,ze),ya=!0}else ya&&In==="seat"&&on&&!kn&&!li&&(ya=!1,Ls());if($.uHdr.value=0,vt.render(q,i.clientHeight*st,Math.min(100,Math.max(0,F)),A),fn){let ht=Ma==="video"&&Y;ht&&(Y.mesh.material=Y.art),ti&&(ti.style.visibility="hidden"),$.uHdr.value=0,Rg(),ht&&(Y.mesh.material=_a)}else{ti&&(ti.style.visibility=""),Es&&dg();let ht=1-vn,ot=$s.supported&&zn>0&&ht>=.04;$.uHdr.value=ot?1:0,ot?$s.render(ft,q,{tier:zn,showK:ht,energy:hi.state.energy,thermal:hi.state.blinderThermal,strobe:hi.state.strobe}):xt.render(ft,q)}if(ml>0)ml--;else if(F>0&&F<=250&&(rh+=Math.min(100,F),++sh===60)){let ht=rh/sh;ht>28?(pl=0,st>1.25?(st=Math.max(1,st-.25),xt.setPixelRatio(st),nr()):ht>34&&zn>1?(zn=1,as.setTier(zn),As.setTier(zn)):ht>48&&zn>0&&(zn=0,as.setTier(zn),As.setTier(zn))):ht<24&&(zn<Xu||st<j)?++pl>=2&&(pl=0,zn<Xu?(zn++,as.setTier(zn),As.setTier(zn)):st<j&&(st=Math.min(j,st+.25),xt.setPixelRatio(st),nr())):pl=0,sh=0,rh=0}Vi=requestAnimationFrame(Ra)}let Ed=()=>{!document.hidden&&!fl&&!Vi&&(Ca=performance.now(),Ra())};document.addEventListener("visibilitychange",Ed);let Cd=A=>{A.preventDefault(),fl=!0,Vi&&(cancelAnimationFrame(Vi),Vi=0),M&&M(A)},Rd=A=>{fl=!1,Ca=performance.now(),nr(),T&&T(A),ih&&!hl&&dl&&!document.hidden&&!Vi&&Ra()};if(di.addEventListener("webglcontextlost",Cd,!1),di.addEventListener("webglcontextrestored",Rd,!1),g&&(fn={seat:g},js.visible=!0,js.position.set(g.x,g.y,g.z)),m){on=m,Mr=y,$.uStand.value=v?1:0;let A=Q.has(m)?Q.get(m):n.indexOf(m);_d(A),el(m,fn&&fn.seat),vt.setSeat(m),ki.position.set(m.x,m.y,m.z),fn&&ul(),ll({fly:!1})}else Mr=y,$.uStand.value=v?1:0,el(null,fn&&fn.seat),fn&&ul(),It(),Ft.visible=!0,J&&(J.visible=!1),Nt&&Nt.mesh&&(Nt.mesh.visible=!1);function Pg(){return xt.getContext().isContextLost()||xt.info.programs.every(A=>A.isReady())}xt.compile(ft,q);let Ig=performance.now();return{ready:new Promise((A,F)=>{(function ht(){if(hl){A(!1);return}if(!Pg()&&performance.now()-Ig<15e3){setTimeout(ht,10);return}try{ih=!0,Ca=performance.now(),Vi||Ra(),A(!0)}catch(ot){F(ot)}})()}),setSeat(A,F,ht={}){on=A,Mr=F,$.uStand.value=ht.stand??F>1.3?1:0,_d(Q.has(A)?Q.get(A):n.indexOf(A)),el(A,fn&&fn.seat),vt.setSeat(A),ki.position.set(A.x,A.y,A.z),ll({fly:!!ht.fly})},setEye(A,F=A>1.3){if(Mr=A,ul(),$.uStand.value=F?1:0,In==="seat"&&on&&!kn){let ht=yg();q.position.copy(Qu()),rl(q.position.clone().add(ht)),Ls()}},setMode(A,F={}){A==="seat"&&on?ll(F):A==="over"?wg(F):A==="ado"&&bg(F)},getState(){return{mode:In,flying:!!kn||!!li,crowd:zi.instanceCount,compare:fn&&`${fn.seat.block}-${fn.seat.row}-${fn.seat.num}`,split:fn?Ta()?"v":"h":null,cam2:fn?ji.position.toArray().map(A=>+A.toFixed(2)):null,seat:on&&`${on.block}-${on.row}-${on.num}`,camera:q.position.toArray().map(A=>+A.toFixed(2)),fov:+q.fov.toFixed(1),pixelRatio:st,show:vi,house:+vn.toFixed(2),fire:$.uFireK.value>0,screen:Ma,heat:Ot,venueFx:vr.state(),immersion:as.state(),lighting:{cue:hi.state.cue,preset:hi.state.preset,thermal:+hi.state.blinderThermal.toFixed(2),laser:+hi.state.laserGain.toFixed(2),energy:+hi.state.energy.toFixed(2),blackout:hi.state.blackout,bloom:$s.supported&&zn>0&&1-vn>=.04,...As.state()},draw:xt.info.render.calls,perf:{tier:zn,pixelRatio:st},videoColor:We.active,led:vt.state(),sides:vt.state().side.map(()=>+vt.level().toFixed(2)),dir:q.getWorldDirection(new K).toArray().map(A=>+A.toFixed(2))}},setShow(A,F){A&&!vi&&(Wu=performance.now(),Rs=-1,Ju(0),ml=Math.max(ml,45)),vi=!!A,nd=A?0:1,F!==void 0&&(Vu=F)},setCompare(A){fn=A?{seat:A}:null,js.visible=!!A,A&&(js.position.set(A.x,A.y,A.z),ul()),el(on,A),A||nr()},snapshot(A=1200){let F=xt.domElement;if(!F.width||!F.height)return null;let ht=Ma==="video"&&Y;ht&&(Y.mesh.material=Y.art);try{fn&&(q.aspect=i.clientWidth/i.clientHeight,Ei());let ot=1-vn;$s.supported&&zn>0&&ot>=.04?($.uHdr.value=1,$s.render(ft,q,{tier:zn,showK:ot,energy:hi.state.energy,thermal:hi.state.blinderThermal,strobe:hi.state.strobe})):($.uHdr.value=0,xt.render(ft,q));let Tt=Math.min(1,A/F.width),At=document.createElement("canvas");At.width=Math.round(F.width*Tt),At.height=Math.round(F.height*Tt);let Bt=At.getContext("2d");return Bt.fillStyle="#020308",Bt.fillRect(0,0,At.width,At.height),Bt.drawImage(F,0,0,At.width,At.height),At}finally{ht&&(Y.mesh.material=_a)}},zoom(A){return th(),Is()?(xi=wn.clamp(er()/Math.max(1,A),Uu,er()),Ei(),il()):1},zoomMax:()=>+(Ks/Uu).toFixed(2),lifeSize(A){return cs=A&&A.mm>0&&A.dist>0?{mm:A.mm,dist:A.dist}:null,!cs&&Is()&&(xi=er()),sl=null,Ei(),il()},isLife:()=>!!cs,getZoom:il,walk(A,F,ht){on&&A&&A.length>1&&Sg(A,F,ht)},look(A){In!=="seat"||!on||kn||(rl(A==="screen"&&s.screen?new K(...s.screen):ls),al(),xi=Ks,Ls(),Ei())},setPen:id,setVideoColor:lg,setHeat:Ag,setRoam:A=>vr.setRoam(A),setLedChart:A=>vt.setChartMode(A),setScreen:fg,setScreenText:pg,setSideText:A=>vt.setLine(A),setSideSong:A=>vt.setSong(A),setSideInfo:A=>vt.setInfo(A),fire(){jo=Gu>0?Gu:performance.now()/1e3,xr=.02,os=1,vr.triggerWater(),as.launchConfetti()},pump:()=>as.pump(),confetti:()=>as.launchConfetti(),resize:nr,dispose(){hl=!0,cancelAnimationFrame(Vi),Vi=0,document.removeEventListener("visibilitychange",Ed),di.removeEventListener("webglcontextlost",Cd),di.removeEventListener("webglcontextrestored",Rd),Td.disconnect(),Ad.disconnect(),ei.dispose(),vt.dispose(),$s.dispose();let A=new Set,F=new Set,ht=new Set,ot=At=>{At&&At instanceof Zn&&!ht.has(At)&&(ht.add(At),At.dispose())},Tt=At=>{if(!(!At||F.has(At))){F.add(At);for(let Bt of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])ot(At[Bt]);if(At.uniforms)for(let Bt of Object.values(At.uniforms))Bt&&Bt.value&&ot(Bt.value);At.dispose()}};ft.traverse(At=>{At.geometry&&!A.has(At.geometry)&&(A.add(At.geometry),At.geometry.dispose()),Array.isArray(At.material)?At.material.forEach(Tt):Tt(At.material)}),Tt(_a),Y&&Tt(Y.art),Cs&&Tt(Cs.material),ot(bt),ot($i),ot(U),ot(je),ot(nn),xt.dispose(),di.remove(),ti&&ti.remove()}}}function rs(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function jb(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),a=Math.ceil(n/r),[o,l]=rs(r*s,a*s),c=s/2,u=s*(56/128),p=s*(104/128),h=new Float32Array(n*3),d=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let S=0;S<n;S++){let[M,T]=e[S],f=S%r,x=Math.floor(S/r),_=f*s+c,N=x*s+c,C=t&&t[M]||M;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(_,N,u,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let L=Math.round(s*(C.length>1?50:64)/128);l.font=`700 ${L}px system-ui, sans-serif`;let k=l.measureText(C).width;k>p&&(L=Math.floor(L*p/k),l.font=`700 ${L}px system-ui, sans-serif`),l.fillText(C,_,N+s*(4/128)),h[S*3]=T.x/T.n,h[S*3+1]=T.y+(T.floor?3:5),h[S*3+2]=T.z/T.n,d[S*3]=f,d[S*3+1]=x,d[S*3+2]=T.floor?2.6:4}let m=new gn(o),y=new De(1,1),v=new Ni;v.index=y.index,v.setAttribute("position",y.getAttribute("position")),v.setAttribute("uv",y.getAttribute("uv")),v.setAttribute("aPos",new $e(h,3)),v.setAttribute("aCell",new $e(d,3)),v.instanceCount=n;let g=new Te({uniforms:{uMap:{value:m},uGrid:{value:[r,a]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),w=new he(v,g);return w.frustumCulled=!1,w.renderOrder=10,w}function Qb(i,t=null){let n=Math.round(1024/i),[s,r]=rs(1024,n);r.clearRect(0,0,1024,n),r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(2,180,245,0.65)",r.shadowBlur=Math.round(n*.045),r.fillStyle="#f8fafc",r.font=`900 ${Math.round(n*.165)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36),r.shadowBlur=0;let a='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.056)}px ${a}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.5),r.font=`500 ${Math.round(n*.034)}px ${a}`,r.fillStyle="rgba(248,250,252,.78)",r.fillText(t.sub,1024/2,n*.58),r.strokeStyle="rgba(251,207,232,.52)",r.lineWidth=Math.max(2,n*.005);let l=n*.06,c=n*.11;for(let[u,p,h,d]of[[l,l,1,1],[1024-l,l,-1,1],[l,n-l,1,-1],[1024-l,n-l,-1,-1]])r.beginPath(),r.moveTo(u,p+d*c),r.lineTo(u,p),r.lineTo(u+h*c,p),r.stroke()}else r.font=`700 ${Math.round(n*.044)}px system-ui, sans-serif`,r.fillStyle="rgba(224,242,254,.88)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.49),r.strokeStyle="rgba(125,211,252,.45)",r.lineWidth=Math.max(2,n*.0035),r.beginPath(),r.moveTo(1024*.32,n*.55),r.lineTo(1024*.68,n*.55),r.stroke();let o=new gn(s);return o.colorSpace=Qe,o.anisotropy=4,o}function tS(i,t,e,n){return new Te({uniforms:{...i,uLabel:{value:t},uAsp:{value:e},uLvl:{value:.22},uReduce:{value:n?1:0}},vertexShader:`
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
      }`})}function eS(i){let e=Math.round(1024/i),[n,s]=rs(1024,e),r=new gn(n);r.colorSpace=Qe,r.anisotropy=4;let a=new en({map:r,toneMapped:!1,fog:!1});function o({line:l="",cue:c="",pen:u=[]}={}){let p=u&&u.length?u:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),p.slice(0,4).forEach((d,m,y)=>{let v=1024*(m+.5)/y.length,g=s.createRadialGradient(v,e*1.05,0,v,e*1.05,e*.9);g.addColorStop(0,d),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=p[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let h=Math.round(e*.11);for(s.font=`700 ${h}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;h>24&&s.measureText(l).width>1024*.9;)h-=4,s.font=`700 ${h}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:a,draw:o}}function nS(){let[i,t]=rs(256,432);uS(t,128,20,400,"#020308");let e=new gn(i);return e.colorSpace=Qe,e}function iS(){let[i,t]=rs(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new gn(i);return n.colorSpace=Qe,n}function sS(){let i=[],t=[],e=(a,o,l,c,u,p)=>{i.push(...a,...o,...l,...a,...l,...c);for(let h of[u,u,p,u,p,p])t.push(h,h,h)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new pn;return r.setAttribute("position",new Xe(i,3)),r.setAttribute("color",new Xe(t,3)),r.computeVertexNormals(),r}function rS(){let[t,e]=rs(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let a=0;a<128;a+=2){let o=Math.sin(a*12.9898)*43758.5453;e.fillStyle=o-Math.floor(o)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,a,128,1)}let r=new gn(t);return r.colorSpace=Qe,r}function aS(i){let[t,e]=rs(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new gn(t);return n.wrapS=Pi,n.wrapT=Pi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function oS(){let[i,t]=rs(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new gn(i);return e.wrapS=e.wrapT=Pi,e.colorSpace=Qe,e.anisotropy=4,e}function lS(){let[i,t]=rs(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new gn(i);return e.wrapS=e.wrapT=Pi,e.colorSpace=Qe,e}function cS(i){let[t,e]=rs(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new gn(t);return s.colorSpace=Qe,s}function uS(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{T3 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
